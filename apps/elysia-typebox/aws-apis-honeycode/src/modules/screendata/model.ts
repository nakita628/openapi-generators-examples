import { t, type UnwrapSchema } from 'elysia'
import { VariableValueSchema } from '../../components/schemas'

export const ScreendataModel = {
  GetScreenDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetScreenDataBody: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the workbook that contains the screen.',
    }),
    appId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the app that contains the screen.',
    }),
    screenId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the screen.',
    }),
    variables: t.Optional(
      t.Record(t.String(), VariableValueSchema, {
        description:
          ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 1,
        maxLength: 1024,
        description:
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
      }),
    ),
  }),
} as const

export type ScreendataModel = {
  [k in keyof typeof ScreendataModel]: UnwrapSchema<(typeof ScreendataModel)[k]>
}
