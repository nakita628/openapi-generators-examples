import { Elysia, t } from 'elysia'
import {
  ZoneOffsetSchema,
  ZoneOffsetTransitionSchema,
  ZoneRulesSchema,
} from '../../components/schemas'
import { NotQuiteCircularModel } from './model'

export const notQuiteCircular = new Elysia()
  .model({
    ZoneOffset: ZoneOffsetSchema,
    ZoneOffsetTransition: ZoneOffsetTransitionSchema,
    ZoneRules: ZoneRulesSchema,
  })
  .post('/not-quite-circular', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotQuiteCircularModel.postNotQuiteCircularBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
      operationId: 'postNotQuiteCircular',
    },
  })
