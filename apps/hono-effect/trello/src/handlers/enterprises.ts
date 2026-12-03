import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BoardFieldsSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          member_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_sort: Schema.optionalKey(Schema.String),
          member_sortBy: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_sortOrder: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('id')),
          ),
          member_startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          member_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          organizations: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          organization_paid_accounts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          organization_memberships: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/auditlog',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/admins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName, userName')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/signupUrl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticate: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          confirmationAccepted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          returnUrl: Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          tosAccepted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licensed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          deactivated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          collaborator: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          managed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          admin: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          activeSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          inactiveSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          cursor: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sort: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.NullOr(
            Schema.Literals(['ascending', 'descending', 'asc', 'desc']),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          startIndex: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9999),
              ),
          ),
          count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/:idMember',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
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
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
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
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activeSince: Schema.optionalKey(Schema.String),
          inactiveSince: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprises/:id/tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          startIndex: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(9999),
              ),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/organizations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ idOrganization: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          fields: MemberFieldsSchema.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials, username'),
            ),
          ),
          organization_fields: OrganizationFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('displayName')),
          ),
          board_fields: BoardFieldsSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TrelloIDSchema,
          idOrganizations: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({
                    id: Schema.optionalKey(TrelloIDSchema),
                    name: Schema.optionalKey(Schema.String),
                    displayName: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                    ),
                    dateLastActivity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                    ),
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                        boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                        attachmentRestrictions: Schema.optionalKey(
                          Schema.Unknown.pipe(
                            Schema.decodeTo(
                              Schema.Unknown,
                              SchemaTransformation.transform<unknown, unknown>({
                                decode: (input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                encode: (output) => output,
                              }),
                            ),
                            Schema.decodeTo(
                              Schema.Array(
                                Schema.Literals([
                                  'computer',
                                  'trello',
                                  'google-drive',
                                  'box',
                                  'onedrive',
                                  'link',
                                ]),
                              ),
                            ),
                          ),
                        ),
                        permissionLevel: Schema.optionalKey(
                          Schema.Literals([
                            'org',
                            'private',
                            'public',
                            'enterprise',
                            'domain',
                          ]).annotate({ jsonSchemaExamples: ['private'] }),
                        ),
                      }),
                    ),
                    idEnterprise: Schema.optionalKey(TrelloIDSchema),
                    offering: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => URL.canParse(input)),
                      ).annotate({ jsonSchemaExamples: ['https://trello.com/w/<name>'] }),
                    ),
                    idBoards: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    memberships: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                      ),
                    ),
                    premiumFeatures: Schema.optionalKey(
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
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
