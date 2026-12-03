import { t, type UnwrapSchema } from 'elysia'
import { JsonSuccessBaseSchema } from '../../components/schemas'

export const UserUploadsModel = {
  uploadFileBody: t.Form({ filename: t.Optional(t.File({ example: '/path/to/file' })) }),
  uploadFileResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        uri: t.Optional(
          t.String({
            description:
              'The URL of the uploaded file. Alias of `url`.\n\n**Changes**: Deprecated in Zulip 9.0 (feature level 272). The term\n"URI" is deprecated in [web standards](https://url.spec.whatwg.org/#goals).\n',
            deprecated: true,
          }),
        ),
        url: t.Optional(
          t.String({
            description:
              'The URL of the uploaded file.\n\n**Changes**: New in Zulip 9.0 (feature level 272). Previously,\nthis property was only available under the legacy `uri` name.\n',
          }),
        ),
        filename: t.Optional(
          t.String({
            description:
              'The filename that Zulip stored the upload as. This usually\ndiffers from the basename of the URL when HTML escaping is\nrequired to generate a valid URL.\n\nClients generating a Markdown link to a newly uploaded file\nshould do so by combining the `url` and `filename` fields in the\nresponse as follows: `[{filename}]({url})`, with care taken to\nclean `filename` of `[` and `]` characters that might break\nMarkdown rendering.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          uri: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
          url: '/user_uploads/1/4e/m2A3MSqFnWRLUf9SaPzQ0Up_/zulip.txt',
          filename: 'zulip.txt',
        },
      },
    ),
  ]),
  getFileTemporaryUrlParams: t.Object({
    realm_id_str: t.Integer({ maximum: 9007199254740991 }),
    filename: t.String(),
  }),
  getFileTemporaryUrlResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        url: t.Optional(
          t.String({
            description:
              "A temporary URL that can be used to access the uploaded file\nwithout Zulip's normal API authentication.\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          url: '/user_uploads/temporary/322F32632F39765378464E4C63306D3961396F4970705A4D74424565432F7A756C69702E7478743A316A5053616A3A3938625F44393446466D37357254315F4F414C425A4553464F6A55',
        },
      },
    ),
  ]),
} as const

export type UserUploadsModel = {
  [k in keyof typeof UserUploadsModel]: UnwrapSchema<(typeof UserUploadsModel)[k]>
}
