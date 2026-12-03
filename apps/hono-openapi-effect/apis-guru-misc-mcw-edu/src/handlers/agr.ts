import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    describeRoute({
      operationId: 'getAffectedGenomicModelsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Get affected genomic models (rat strains with gene alleles) submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/alleles/:taxonId',
    describeRoute({
      operationId: 'getAllelesForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get gene allele records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/expression/:taxonId',
    describeRoute({
      operationId: 'getExpressionForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get expression annotations submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    describeRoute({
      operationId: 'getPhenotypesForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get phenotype annotations submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/variants/:taxonId',
    describeRoute({
      operationId: 'getVariantsForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get basic variant records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/:taxonId',
    describeRoute({
      operationId: 'getGenesForLatestAssemblyUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get gene records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
