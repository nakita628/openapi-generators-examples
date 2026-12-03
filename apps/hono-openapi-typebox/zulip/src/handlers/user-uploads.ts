import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { JsonSuccessBaseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        uri: Type.Optional(
                          Type.String({
                            description:
                              'The URL of the uploaded file. Alias of `url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 272). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
                            deprecated: true,
                          }),
                        ),
                        url: Type.Optional(
                          Type.String({
                            description:
                              'The URL of the uploaded file.\n\n**Changes**: New in Zulip 9.0 (feature level 272). Previously,\nthis property was only available under the legacy `uri` name.\n',
                          }),
                        ),
                        filename: Type.Optional(
                          Type.String({
                            description:
                              'The filename that Zulip stored the upload as. This usually\ndiffers from the basename of the URL when HTML escaping is\nrequired to generate a valid URL.\n\nClients generating a Markdown link to a newly uploaded file\nshould do so by combining the `url` and `filename` fields in the\nresponse as follows: `[{filename}]({url})`, with care taken to\nclean `filename` of `[` and `]` characters that might break\nMarkdown rendering.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            msg: '',
                            result: 'success',
                            uri: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                            url: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
                            filename: 'zulip.txt',
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({ filename: Type.Optional(Type.String({ examples: ['/path/to/file'] })) }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    JsonSuccessBaseSchema,
                    Type.Object(
                      {
                        result: Type.Optional(Type.Any()),
                        msg: Type.Optional(Type.Any()),
                        ignored_parameters_unsupported: Type.Optional(Type.Any()),
                        url: Type.Optional(
                          Type.String({
                            description:
                              "A temporary URL that can be used to access the uploaded file\nwithout Zulip's normal API authentication.\n",
                          }),
                        ),
                      },
                      {
                        additionalProperties: false,
                        examples: [
                          {
                            msg: '',
                            result: 'success',
                            url: '/user_uploads/temporary/322F32632F39765378464E4C63306D3961396F4970705A4D74424565432F7A756C69702E7478743A316A5053616A3A3938625F44393446466D37357254315F4F414C425A4553464F6A55',
                          },
                        ],
                      },
                    ),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          realm_id_str: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          filename: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
