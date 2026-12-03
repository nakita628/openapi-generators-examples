import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyParamSchema } from '../components'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  sValidator('query', v.partial(v.object({ api_key: ApiKeyParamSchema }))),
  sValidator(
    'json',
    v.object({
      query: v.pipe(
        v.string(),
        v.description('Freeform address input to cleanse\n'),
        v.metadata({ examples: ['10 Downing Street, London, SW2A 2BN'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
