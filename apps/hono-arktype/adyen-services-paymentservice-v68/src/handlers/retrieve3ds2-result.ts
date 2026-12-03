import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ThreeDS2ResultRequestSchema } from '../components'

export const retrieve3ds2ResultHandler = new Hono().post(
  '/retrieve3ds2Result',
  sValidator('json', ThreeDS2ResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
