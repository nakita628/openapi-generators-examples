import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { JsonSuccessBaseSchema } from '../components'

export const userUploadsHandler = new Hono()
  .post(
    '/user_uploads',
    describeRoute({
      operationId: 'upload-file',
      summary: 'Upload a file',
      tags: ['messages'],
      description:
        "[Upload](/help/share-and-upload-files) a single file and get the corresponding URL.\n\nInitially, only you will be able to access the link. To share the\nuploaded file, you'll need to [send a message][send-message]\ncontaining the resulting link. Users who can already access the link\ncan reshare it with other users by sending additional Zulip messages\ncontaining the link.\n\nThe maximum allowed file size is available in the `max_file_upload_size_mib`\nfield in the [`POST /register`](/api/register-queue) response. Note that\nlarge files (25MB+) may fail to upload using this API endpoint due to\nnetwork-layer timeouts, depending on the quality of your connection to the\nZulip server.\n\nFor uploading larger files, `/api/v1/tus` is an endpoint implementing the\n[`tus` resumable upload protocol](https://tus.io/protocols/resumable-upload),\nwhich supports uploading arbitrarily large files limited only by the server's\n`max_file_upload_size_mib` (Configured via `MAX_FILE_UPLOAD_SIZE` in\n`/etc/zulip/settings.py`). Clients which send authenticated credentials\n(either via browser-based cookies, or API key via `Authorization` header) may\nuse this endpoint to upload files.\n\n**Changes**: The `api/v1/tus` endpoint supporting resumable uploads was\nintroduced in Zulip 10.0 (feature level 296). Previously,\n`max_file_upload_size_mib` was typically 25MB.\n\n[uploaded-files]: /help/manage-your-uploaded-files\n[send-message]: /api/send-message\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        uri: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the uploaded file. Alias of `url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 272). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                            jsonSchemaDeprecated: true,
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The URL of the uploaded file.\n\n**Changes**: New in Zulip 9.0 (feature level 272). Previously,\nthis property was only available under the legacy `uri` name.\n',
                          }),
                        ),
                        filename: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The filename that Zulip stored the upload as. This usually\ndiffers from the basename of the URL when HTML escaping is\nrequired to generate a valid URL.\n\nClients generating a Markdown link to a newly uploaded file\nshould do so by combining the `url` and `filename` fields in the\nresponse as follows: `[{filename}]({url})`, with care taken to\nclean `filename` of `[` and `]` characters that might break\nMarkdown rendering.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'result',
                              'msg',
                              'ignored_parameters_unsupported',
                              'uri',
                              'url',
                              'filename',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            msg: '',
                            result: 'success',
                            uri: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                            url: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                            filename: 'zulip.txt',
                          },
                        ],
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ jsonSchemaExamples: ['/path/to/file'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_uploads/:realm_id_str/:filename',
    describeRoute({
      operationId: 'get-file-temporary-url',
      summary: 'Get public temporary URL for an uploaded file',
      tags: ['messages'],
      description:
        "Get a temporary URL for access to an [uploaded file](/api/upload-file)\nthat doesn't require authentication.\n\nThe `SIGNED_ACCESS_TOKEN_VALIDITY_IN_SECONDS` server setting controls\nthe valid length of time for temporary access, which generally is set\nto a default of 60 seconds. Consumers of this API are expected to\nimmediately request the URL that it returns, and should not store it\nin any way.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
      responses: {
        '200': {
          description: 'Success.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = JsonSuccessBaseSchema
                    const M1 = Schema.StructWithRest(
                      Schema.Struct({
                        result: Schema.optionalKey(Schema.Unknown),
                        msg: Schema.optionalKey(Schema.Unknown),
                        ignored_parameters_unsupported: Schema.optionalKey(Schema.Unknown),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "A temporary URL that can be used to access the uploaded file\nwithout Zulip's normal API authentication.\n",
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['result', 'msg', 'ignored_parameters_unsupported', 'url'].includes(
                              key,
                            ),
                          ),
                        ),
                      )
                      .annotate({
                        jsonSchemaExamples: [
                          {
                            msg: '',
                            result: 'success',
                            url: '/user_uploads/temporary/322F32632F39765378464E4C63306D3961396F4970705A4D74424565432F7A756C69702E7478743A316A5053616A3A3938625F44393446466D37357254315F4F414C425A4553464F6A55',
                          },
                        ],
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          realm_id_str: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          filename: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
