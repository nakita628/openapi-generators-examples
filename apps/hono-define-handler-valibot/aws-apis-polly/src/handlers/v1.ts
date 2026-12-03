import { Hono } from 'hono'
import {
  getV1LexiconsLexiconNameHandler,
  putV1LexiconsLexiconNameHandler,
  deleteV1LexiconsLexiconNameHandler,
  getV1VoicesHandler,
  getV1SynthesisTasksTaskIdHandler,
  getV1LexiconsHandler,
  getV1SynthesisTasksHandler,
  postV1SynthesisTasksHandler,
  postV1SpeechHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/lexicons/:LexiconName',
    getV1LexiconsLexiconNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/lexicons/:LexiconName',
    putV1LexiconsLexiconNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/lexicons/:LexiconName',
    deleteV1LexiconsLexiconNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/voices',
    getV1VoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/synthesisTasks/:TaskId',
    getV1SynthesisTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/lexicons',
    getV1LexiconsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/synthesisTasks',
    getV1SynthesisTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/synthesisTasks',
    postV1SynthesisTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/speech',
    postV1SpeechHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
