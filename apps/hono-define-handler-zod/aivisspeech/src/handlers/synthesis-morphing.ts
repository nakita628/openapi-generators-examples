import { Hono } from 'hono'
import { postSynthesisMorphingHandler } from '../routes'

export const synthesisMorphingHandler = new Hono().post(
  '/synthesis_morphing',
  postSynthesisMorphingHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
