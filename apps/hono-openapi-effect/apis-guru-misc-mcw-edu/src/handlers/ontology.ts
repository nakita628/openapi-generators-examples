import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TermSchema } from '../components'

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    describeRoute({
      operationId: 'getOntDagsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Array(Schema.String)),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns child and parent terms for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    describeRoute({
      operationId: 'isDescendantOfUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns true or false for terms',
      tags: ['Ontology'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accId1: Schema.String, accId2: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId',
    describeRoute({
      operationId: 'getTermUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TermSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns term for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
