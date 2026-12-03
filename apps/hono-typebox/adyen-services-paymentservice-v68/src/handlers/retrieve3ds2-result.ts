import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ThreeDS2ResultRequestSchema } from '../components'

export const retrieve3ds2ResultHandler = new Hono().post(
  '/retrieve3ds2Result',
  tbValidator('json', ThreeDS2ResultRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
