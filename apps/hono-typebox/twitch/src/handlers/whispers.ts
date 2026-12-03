import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SendWhisperBodySchema } from '../components'

export const whispersHandler = new Hono().post(
  '/whispers',
  tbValidator('query', Type.Object({ from_user_id: Type.String(), to_user_id: Type.String() })),
  tbValidator('json', SendWhisperBodySchema),
  (c) => { throw new Error('Not implemented') },
)
