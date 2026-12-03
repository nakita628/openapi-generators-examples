import { t, type UnwrapSchema } from 'elysia'
import { GooglerpcStatusSchema, ServingResponseSetSchema } from '../../components/schemas'

export const V1Model = {
  CreateCorpusHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  DeleteCorpusHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  DeleteHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  IndexHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  ListCorporaHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  QueryHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  ResetCorpusHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  StreamQueryHeaders: t.Object({ 'customer-id': t.Integer({ maximum: 9007199254740991 }) }),
  StreamQueryResponse200: t.Object(
    { error: t.Optional(GooglerpcStatusSchema), result: t.Optional(ServingResponseSetSchema) },
    { title: 'Stream result of servingResponseSet' },
  ),
  FileUploadQuery: t.Object({
    c: t.Integer({ maximum: 9007199254740991 }),
    o: t.Integer({ maximum: 9007199254740991 }),
    d: t.Optional(t.Boolean()),
  }),
  FileUploadBody: t.Form({
    doc_metadata: t.Optional(
      t.String({
        description: 'A JSON string of any additional metadata you want attached to the file.',
      }),
    ),
    file: t.Optional(t.File({ description: 'The file to be indexed into Vectara.' })),
  }),
  FileUploadResponse200: t.Object({
    response: t.Optional(
      t.Object({
        quotaConsumed: t.Optional(
          t.Object({
            numChars: t.Optional(
              t.String({
                description: 'The number of characters Vectara indexed from the file uploaded.',
              }),
            ),
            numMetadataChars: t.Optional(
              t.String({
                description:
                  'The number of metadata characters Vectara indexed from the file uploaded.',
              }),
            ),
          }),
        ),
        status: t.Optional(t.Object({})),
      }),
    ),
  }),
  FileUploadResponse400: t.Object({
    httpCode: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Returned HTTP code' }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
