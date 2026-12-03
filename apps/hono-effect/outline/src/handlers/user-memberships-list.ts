import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PaginationSchema } from '../components'

export const userMembershipsListHandler = new Hono().post(
  '/userMemberships.list',
  sValidator('json', Schema.toStandardSchemaV1(PaginationSchema)),
  (c) => { throw new Error('Not implemented') },
)
