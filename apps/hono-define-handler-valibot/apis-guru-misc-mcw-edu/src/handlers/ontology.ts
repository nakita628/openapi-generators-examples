import { Hono } from 'hono'
import {
  getOntologyOntAccIdHandler,
  getOntologyTermAccId1AccId2Handler,
  getOntologyTermAccIdHandler,
} from '../routes'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    getOntologyOntAccIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    getOntologyTermAccId1AccId2Handler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ontology/term/:accId',
    getOntologyTermAccIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
