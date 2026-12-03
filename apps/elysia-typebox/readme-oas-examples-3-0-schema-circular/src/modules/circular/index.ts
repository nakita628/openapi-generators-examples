import { Elysia, t } from 'elysia'
import {
  BodyPartSchema,
  ContentDispositionSchema,
  FormDataBodyPartSchema,
  FormDataContentDispositionSchema,
  MessageBodyWorkersSchema,
  MultiPartSchema,
  ParameterizedHeaderSchema,
} from '../../components/schemas'
import { CircularModel } from './model'

export const circular = new Elysia()
  .model({
    BodyPart: BodyPartSchema,
    ContentDisposition: ContentDispositionSchema,
    FormDataBodyPart: FormDataBodyPartSchema,
    FormDataContentDisposition: FormDataContentDispositionSchema,
    MessageBodyWorkers: MessageBodyWorkersSchema,
    MultiPart: MultiPartSchema,
    ParameterizedHeader: ParameterizedHeaderSchema,
  })
  .put('/circular', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CircularModel.putCircularHeaders,
    body: CircularModel.putCircularBody,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: { tags: [], operationId: 'putCircular' },
  })
