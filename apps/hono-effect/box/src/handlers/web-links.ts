import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { SharedLinkOtpWritableSchema } from '../components'

export const webLinksHandler = new Hono()
  .post(
    '/web_links',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'The URL that this web link links to. Must start with\n`"http://"` or `"https://"`.',
            jsonSchemaExamples: ['https://box.com'],
          }),
          parent: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of parent folder.',
              jsonSchemaExamples: ['0'],
            }),
          }).annotate({ description: 'The parent folder to create the web link within.' }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the web link. Defaults to the URL if not set.',
              jsonSchemaExamples: ['Box Website'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the web link.',
              jsonSchemaExamples: ['Cloud Content Management'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ boxapi: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new URL that the web link links to. Must start with\n`"http://"` or `"https://"`.',
              jsonSchemaExamples: ['https://box.com'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              user_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The input for `user_id` is optional. Moving to non-root folder is not allowed when `user_id` is present. Parent folder id should be zero when `user_id` is provided.',
                  jsonSchemaExamples: ['12346930'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The new parent folder to put the web link in.\nUse this to move the web link to a different folder.',
                    }),
                  )(input),
                ),
              ),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new name for the web link. Defaults to the URL if not set.',
              jsonSchemaExamples: ['Box Website'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A new description of the web link.',
              jsonSchemaExamples: ['Cloud Content Management'],
            }),
          ),
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-not-use-this-password'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The settings for the shared link to update.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/web_links/:web_link_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional new name for the web link.',
              jsonSchemaExamples: ['Restored.docx'],
            }),
          ),
          parent: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of parent item.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
            })
              .annotate({ description: 'The parent for this item.' })
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'Specifies an optional ID of a folder to restore the web link\nto when the original folder no longer exists.\n\nPlease be aware that this ID will only be used if the original\nfolder no longer exists. Use this ID to provide a fallback\nlocation to restore the web link to if the original location\nhas been deleted.',
                    }),
                  )(input),
                ),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id/trash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/web_links/:web_link_id/trash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/web_links/:web_link_id#get_shared_link',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#add_shared_link',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the file (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'This value can only be `true` is `type` is `file`.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'The settings for the shared link to create on the web link.\n\nUse an empty object (`{}`) to use the default settings for shared\nlinks.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#update_shared_link',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.Struct({
              access: Schema.optionalKey(
                Schema.Literals(['open', 'company', 'collaborators']).annotate({
                  description:
                    'The level of access for the shared link. This can be\nrestricted to anyone with the link (`open`), only people\nwithin the company (`company`) and only those who\nhave been invited to the folder (`collaborators`).\n\nIf not set, this field defaults to the access level specified\nby the enterprise admin. To create a shared link with this\ndefault setting pass the `shared_link` object with\nno `access` field, for example `{ "shared_link": {} }`.\n\nThe `company` access level is only available to paid\naccounts.',
                  jsonSchemaExamples: ['open'],
                }),
              ),
              password: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The password required to access the shared link. Set the\npassword to `null` to remove it.\nPasswords must now be at least eight characters\nlong and include a number, upper case letter, or\na non-numeric or non-alphabetic character.\nA password can only be set when `access` is set to `open`.',
                  jsonSchemaExamples: ['do-n8t-use-this-Password'],
                }),
              ),
              vanity_name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 12, {
                    expected: 'a string of at least 12 characters',
                  }),
                ).annotate({
                  description:
                    'Defines a custom vanity name to use in the shared link URL,\nfor example `https://app.box.com/v/my-shared-link`.\n\nCustom URLs should not be used when sharing sensitive content\nas vanity URLs are a lot easier to guess than regular shared\nlinks.',
                  jsonSchemaExamples: ['my-shared-link'],
                }),
              ),
              unshared_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The timestamp at which this shared link will\nexpire. This field can only be set by\nusers with paid accounts. The value must be greater than the\ncurrent date and time.',
                  jsonSchemaExamples: ['2012-12-12T10:53:43-08:00'],
                }),
              ),
              permissions: Schema.optionalKey(
                Schema.Struct({
                  can_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for downloading of files.\nThis can only be set when `access` is set to\n`open` or `company`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_preview: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the shared link allows for previewing of files.\nThis value is always `true`. For shared links on folders\nthis also applies to any items in the folder.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  can_edit: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'This value can only be `true` is `type` is `file`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                }),
              ),
              one_time_passcode: Schema.optionalKey(
                (() => {
                  const M0 = SharedLinkOtpWritableSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'One-time-passcode (OTP) settings for the shared link.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The settings for the shared link to update.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/web_links/:web_link_id#remove_shared_link',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ web_link_id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fields: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shared_link: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description:
                'By setting this value to `null`, the shared link\nis removed from the web link.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
