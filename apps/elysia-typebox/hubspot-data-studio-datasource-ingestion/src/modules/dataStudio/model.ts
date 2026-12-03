import { t, type UnwrapSchema } from 'elysia'
import {
  BodyPartSchema,
  ContentDispositionSchema,
  FormDataBodyPartSchema,
  MediaTypeSchema,
  MultiPartSchema,
  ParameterizedHeaderSchema,
} from '../../components/schemas'

export const DataStudioModel = {
  postDataStudioDataSource202609DataStudioDataSource202609Body: t.Form(
    {
      bodyParts: t.ArrayQuery(BodyPartSchema, {
        example: null,
        description:
          'An array of BodyPart objects, each representing a part of the multipart form data.',
      }),
      contentDisposition: ContentDispositionSchema,
      entity: t.Form(
        {},
        {
          example: null,
          description:
            'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        },
      ),
      fields: t.Record(t.String(), t.ArrayQuery(FormDataBodyPartSchema, { example: null }), {
        example: null,
        description:
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      }),
      headers: t.Record(t.String(), t.ArrayQuery(t.String({ example: null }), { example: null }), {
        example: null,
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
      }),
      mediaType: MediaTypeSchema,
      messageBodyWorkers: t.Form(
        {},
        {
          example: null,
          description:
            'An object representing workers that process the message body of the multipart form data.',
        },
      ),
      parameterizedHeaders: t.Record(
        t.String(),
        t.ArrayQuery(ParameterizedHeaderSchema, { example: null }),
        {
          example: null,
          description:
            'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        },
      ),
      parent: MultiPartSchema,
      providers: t.Form(
        {},
        {
          example: null,
          description: 'An object representing providers associated with the multipart form data.',
        },
      ),
    },
    { example: null },
  ),
  getDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams: t.Object({
    datasourceId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  putDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams: t.Object({
    datasourceId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  putDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdBody: t.Form(
    {
      bodyParts: t.ArrayQuery(BodyPartSchema, {
        example: null,
        description:
          'An array of BodyPart objects, each representing a part of the multipart form data.',
      }),
      contentDisposition: ContentDispositionSchema,
      entity: t.Form(
        {},
        {
          example: null,
          description:
            'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        },
      ),
      fields: t.Record(t.String(), t.ArrayQuery(FormDataBodyPartSchema, { example: null }), {
        example: null,
        description:
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      }),
      headers: t.Record(t.String(), t.ArrayQuery(t.String({ example: null }), { example: null }), {
        example: null,
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
      }),
      mediaType: MediaTypeSchema,
      messageBodyWorkers: t.Form(
        {},
        {
          example: null,
          description:
            'An object representing workers that process the message body of the multipart form data.',
        },
      ),
      parameterizedHeaders: t.Record(
        t.String(),
        t.ArrayQuery(ParameterizedHeaderSchema, { example: null }),
        {
          example: null,
          description:
            'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        },
      ),
      parent: MultiPartSchema,
      providers: t.Form(
        {},
        {
          example: null,
          description: 'An object representing providers associated with the multipart form data.',
        },
      ),
    },
    { example: null },
  ),
  deleteDataStudioDataSource202609DatasourceIdDataStudioDataSource202609DatasourceIdParams:
    t.Object({
      datasourceId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
} as const

export type DataStudioModel = {
  [k in keyof typeof DataStudioModel]: UnwrapSchema<(typeof DataStudioModel)[k]>
}
