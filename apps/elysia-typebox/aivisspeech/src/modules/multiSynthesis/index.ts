import { Elysia, t } from 'elysia'
import { AccentPhraseSchema, AudioQuerySchema, MoraSchema } from '../../components/schemas'
import { MultiSynthesisModel } from './model'

export const multiSynthesis = new Elysia()
  .model({ AccentPhrase: AccentPhraseSchema, AudioQuery: AudioQuerySchema, Mora: MoraSchema })
  .post('/multi_synthesis', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MultiSynthesisModel.multi_synthesisQuery,
    body: MultiSynthesisModel.multi_synthesisBody,
    response: { 200: t.Void(), 422: t.Void() },
    detail: {
      tags: ['音声合成'],
      summary: '複数まとめて音声合成する',
      operationId: 'multi_synthesis',
    },
  })
