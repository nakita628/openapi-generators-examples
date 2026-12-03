import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema } from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  tbValidator('json', Type.Intersect([PaginationSchema, SortingSchema])),
  (c) => { throw new Error('Not implemented') },
)
