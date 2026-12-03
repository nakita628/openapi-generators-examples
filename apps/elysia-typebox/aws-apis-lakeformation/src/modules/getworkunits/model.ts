import { t, type UnwrapSchema } from 'elysia'

export const GetworkunitsModel = {
  GetWorkUnitsQuery: t.Object({
    PageSize: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetWorkUnitsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorkUnitsBody: t.Object({
    NextToken: t.Optional(
      t.String({ description: 'A continuation token, if this is a continuation call.' }),
    ),
    PageSize: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The size of each page to get in the Amazon Web Services service call. This does not affect the number of items returned in the command's output. Setting a smaller page size results in more calls to the Amazon Web Services service, retrieving fewer items in each call. This can help prevent the Amazon Web Services service calls from timing out.",
      }),
    ),
    QueryId: t.String({
      minLength: 36,
      maxLength: 36,
      description: 'The ID of the plan query operation.',
    }),
  }),
} as const

export type GetworkunitsModel = {
  [k in keyof typeof GetworkunitsModel]: UnwrapSchema<(typeof GetworkunitsModel)[k]>
}
