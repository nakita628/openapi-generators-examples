import { Hono } from 'hono'
import { postCollaboratorsHandler } from '../routes'

export const collaboratorsHandler = new Hono().post(
  '/collaborators',
  postCollaboratorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
