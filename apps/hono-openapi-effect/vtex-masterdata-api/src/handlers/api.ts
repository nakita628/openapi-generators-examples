import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreatenewdocumentSchema,
  DeletescorebyfieldRequestSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutscorebyfieldRequestSchema,
  PutscoresRequestSchema,
  PutversionSchema,
  UsingfiltersSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the list of existing data entities in the store.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity list\r\n\r\n> All headers listed below are required.',
      operationId: 'Listdataentities',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { acronym: 'SP', allowGetAll: false, name: 'Sample', primaryKeyType: 'GUID' },
                { acronym: 'AD', allowGetAll: false, name: 'Endereço', primaryKeyType: 'GUID' },
                { acronym: 'CL', allowGetAll: false, name: 'Cliente', primaryKeyType: 'GUID' },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ListdataentitySchema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'List data entities',
      tags: ['Data Entities'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym',
    describeRoute({
      deprecated: false,
      description:
        'Returns the data entity structure with its respective fields and data type.\r\n\r\n### Response status code\r\n\r\n1. Status Code `403`: Access not allowed\r\n2. Status Code `200`: Retrieves data entity structure\r\n\r\n> All headers listed below are required.',
      operationId: 'Getdataentitystructure',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                acronym: 'SP',
                allowGetAll: false,
                fields: [
                  {
                    displayName: 'Atualizado em',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'updatedIn',
                    type: 'Date and Time',
                  },
                  {
                    displayName: 'Atualizado por',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'updatedBy',
                    type: 'User Login',
                  },
                  {
                    displayName: 'Auto increment',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Auto_Increment',
                    type: 'Auto Increment',
                  },
                  {
                    displayName: 'Boolean',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Boolean',
                    type: 'Boolean',
                  },
                  {
                    displayName: 'Criado em',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'createdIn',
                    type: 'Date and Time',
                  },
                  {
                    displayName: 'Criado por',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'createdBy',
                    type: 'User Login',
                  },
                  {
                    displayName: 'Currency',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Currency',
                    type: 'Currency',
                  },
                  {
                    displayName: 'Date',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Date',
                    type: 'Date',
                  },
                  {
                    displayName: 'Date and Time',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Date_Time',
                    type: 'Date and Time',
                  },
                  {
                    displayName: 'Decimal',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Decimal',
                    type: 'Decimal',
                  },
                  {
                    displayName: 'Email',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Email',
                    type: 'Email',
                  },
                  {
                    displayName: 'Entidade de dados',
                    isFilter: false,
                    isInternal: true,
                    isNullable: false,
                    isSearchable: true,
                    name: 'dataEntityId',
                    type: 'Varchar 10',
                  },
                  {
                    displayName: 'File',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'File',
                    type: 'File',
                  },
                  {
                    displayName: 'Filtro automático',
                    isFilter: false,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'auto_filter',
                    type: 'Text',
                  },
                  {
                    displayName: 'ID da loja',
                    isFilter: false,
                    isInternal: true,
                    isNullable: false,
                    isSearchable: false,
                    name: 'accountId',
                    type: 'Varchar 50',
                  },
                  {
                    displayName: 'Id do documento',
                    isFilter: false,
                    isInternal: true,
                    isNullable: false,
                    isSearchable: true,
                    name: 'id',
                    type: 'Varchar 100',
                  },
                  {
                    displayName: 'Integer',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Integer',
                    type: 'Integer',
                  },
                  {
                    displayName: 'Long',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Long',
                    type: 'Long',
                  },
                  {
                    displayName: 'Nome da loja',
                    isFilter: false,
                    isInternal: true,
                    isNullable: false,
                    isSearchable: true,
                    name: 'accountName',
                    type: 'Varchar 100',
                  },
                  {
                    displayName: 'Percent',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Percent',
                    type: 'Percent',
                  },
                  {
                    displayName: 'Relationship',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Relationship',
                    type: 'Relationship',
                  },
                  {
                    displayName: 'Score2',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Score2',
                    type: 'Score2',
                  },
                  {
                    displayName: 'Seguidores',
                    isFilter: false,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: true,
                    name: 'followers',
                    type: 'Text',
                  },
                  {
                    displayName: 'Tags',
                    isFilter: false,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: true,
                    name: 'tags',
                    type: 'Text',
                  },
                  {
                    displayName: 'Text',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Text',
                    type: 'Text',
                  },
                  {
                    displayName: 'Time',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'Time',
                    type: 'Time',
                  },
                  {
                    displayName: 'Ultima interação em',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'lastInteractionIn',
                    type: 'Date and Time',
                  },
                  {
                    displayName: 'Ultima interação por',
                    isFilter: true,
                    isInternal: true,
                    isNullable: true,
                    isSearchable: false,
                    name: 'lastInteractionBy',
                    type: 'User Login',
                  },
                  {
                    displayName: 'URL',
                    isFilter: true,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: false,
                    name: 'URL',
                    type: 'URL',
                  },
                  {
                    displayName: 'User Login',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'User_Login',
                    type: 'User Login',
                  },
                  {
                    displayName: 'Varchar 10',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Varchar10',
                    type: 'Varchar 10',
                  },
                  {
                    displayName: 'Varchar 100',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Varchar100',
                    type: 'Varchar 100',
                  },
                  {
                    displayName: 'Varchar 50',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Varchar50',
                    type: 'Varchar 50',
                  },
                  {
                    displayName: 'Varchar 750',
                    isFilter: false,
                    isInternal: false,
                    isNullable: true,
                    isSearchable: true,
                    name: 'Varchar750',
                    type: 'Varchar 750',
                  },
                ],
                name: 'Sample',
                primaryKeyType: 'GUID',
              },
              schema: resolver(Schema.toStandardSchemaV1(GetdataentityfieldsSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get data entity structure',
      tags: ['Data Entities'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'Createorupdateentiredocument',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Create or update entire document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents',
    describeRoute({
      deprecated: false,
      description:
        'Creates documents through a JSON object where the key is the name of the field.',
      operationId: 'Createnewdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(CreatenewdocumentSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create new document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'Createorupdatepartialdocument',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Create or update partial document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a document.\r\n\r\nAssign the `_fields` parameter in the query string to retrieve the desired fields. If you want to return all the fields use `_fields=_all`.',
      operationId: 'Getdocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { campo1: 'valor1', campo2: 'valor2', campo3: 3 },
              schema: resolver(Schema.toStandardSchemaV1(UsingfiltersSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'Updateentiredocument',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update entire document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    describeRoute({
      deprecated: false,
      description: 'It allows to delete a document.',
      operationId: 'Deletedocument',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Delete document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'Updatepartialdocument',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Update partial document',
      tags: ['Documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'ValidateDocumentbyClusters',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Validate Document by Clusters',
      tags: ['Clusters'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    describeRoute({
      deprecated: false,
      description: 'It allows punctuate in more than one field and more than one key.',
      operationId: 'Putscores',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Put scores',
      tags: ['Score'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(PutscoresRequestSchema).annotate({ description: '' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    describeRoute({
      deprecated: false,
      description: 'It allows to punctuate in a specific field.',
      operationId: 'Putscorebyfield',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Put score by field',
      tags: ['Score'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PutscorebyfieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    describeRoute({
      deprecated: false,
      description: 'Allows you to remove a key from a specific field.',
      operationId: 'Deletescorebyfield',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Delete score by field',
      tags: ['Score'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          'field-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{field-name}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DeletescorebyfieldRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    describeRoute({
      deprecated: false,
      description: 'Allows to list the versions of a document.',
      operationId: 'Listversions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { date: '2016-10-18T16:53:32+00:00', id: '_EAR0cJ7XB5k5grnmm0zeKGlVvVM9WCPV_' },
                { date: '2016-09-08T20:11:42+00:00', id: '_E5SH9WXVvhPBNnbQtYAAGqrIysIeNYhy_' },
                { date: '2016-07-14T00:36:36+00:00', id: '_cwVfOG7S6XeAiDBhNpLiJM1cwRiJcvdp_' },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ListversionSchema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'List versions',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    describeRoute({
      deprecated: false,
      description: 'Returns the version of a document.',
      operationId: 'Getversion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                author: 'user-id',
                document: {
                  accountId: 'my-account-id',
                  accountName: 'my-account',
                  carttag: null,
                  checkouttag: null,
                  dataEntityId: 'CL',
                  departmentVisitedTag: {
                    DisplayValue: 'Ar e Ventilação',
                    Scores: {
                      'Ar e Ventilação': [
                        {
                          Date: '2016-10-18T16:53:31.0842607Z',
                          Point: 1,
                          Until: '2017-04-16T16:53:31.0842607Z',
                        },
                      ],
                    },
                  },
                  email: 'teste@mail.com',
                  followers: [],
                  id: 'my-id',
                  rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
                  rclastsessiondate: '2016-10-18T16:53:00',
                },
                id: 'version-id',
              },
              schema: resolver(Schema.toStandardSchemaV1(GetversionSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get version',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    describeRoute({
      deprecated: false,
      description: 'Updates document with version values.',
      operationId: 'Putversion',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Href: 'http://{{accountName}}.vtexcommercestable.com.br/api/dataentities/CL/documents/b818cbda-e489-11e6-94f4-0ac138d2d42e',
                Id: 'CL-b818cbda-e489-11e6-94f4-0ac138d2d42e',
              },
              schema: resolver(Schema.toStandardSchemaV1(PutversionSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Put version',
      tags: ['Versions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          versionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{versionId}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    describeRoute({
      deprecated: false,
      description:
        'This API allows you to save a file in a field of type `File`.\n\r\n\rWhen using in javascript, you must add the header `content-type` with value `multipart/form-data;`\n\r\n\rYou can upload more than one file. Just add a new field in the `form-data` with type `File`.',
      operationId: 'Saveattachment',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Save attachment',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.instanceOf(File).annotate({ description: 'File to be uploaded' }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    describeRoute({
      deprecated: false,
      description:
        'Use this API to retrieve a file.\r\n\r\nBe sure to include the file extension in the name. Like in this example:\r\n```\r\n/dataentities/CL/documents/123/file/attachments/image.png\r\n```',
      operationId: 'Retrieveattachment',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Retrieve attachment',
      tags: ['Attachments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{id}}'))),
          field: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{field}}'))),
          'file-name': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{file-name}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    describeRoute({
      deprecated: false,
      description:
        'Scrolls through documents according to the query parameter filters.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `429`.\n\r\n\rUse all the features of `search` API to perform filters.\r\n\r\nIn the first request, the `X-VTEX-MD-TOKEN` token will be obtained in the header. This token must be passed to the next request in the query string `_token` parameter. The token has a timeout of 10 minutes, which refreshes after each request.\r\n\r\n**ATTENTION:** To inform the number of documents per request, use the query string parameter `_size`, which has the maximum value of 1000.\r\n\r\nAfter the token is obtained it is no longer necessary to send the filter or document size per page parameters. You only need to resend the token until the document collection is empty.\r\n\r\n### First request example:\r\n```\r\n/dataentities/CL/scroll?isCluster=true&_size=250&_fields=email,firstName\r\n```\r\n\r\nAfter the first request, retrieve the token in the header `X-VTEX-MD-TOKEN` and make the next requests.\r\n\r\n### Example of subsequent requests:\r\n```\r\n/dataentities/CL/scroll?_token=tokenvalueexample\r\n```',
      operationId: 'Scrolldocuments',
      responses: {
        '200': { description: '', headers: {} },
        '429': {
          content: {
            'application/json': {
              example: {},
              schema: {
                description:
                  'Wildcard queries temporarily blocked due to excessive usage. Consider adjusting your code to remove them or reduce the rate of search requests with wildcards (*). This temporary block may also be due to excessive use of requests with the parameter `keyword`.',
              },
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Scroll documents',
      tags: ['Scroll'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/dataentities/:acronym/search',
    describeRoute({
      deprecated: false,
      description:
        'Search documents by the query parameters described below.\n\r\n\r> Avoid sending too many requests with wildcards (`*`) in the search parameters or that use the `keyword` parameter. This may lead to this endpoint being temporarily blocked for your account. If this happens you will receive an error with status code `503`.',
      operationId: 'Searchdocuments',
      responses: {
        '200': {
          description:
            'Use this endpoint to search Master Data v1 documents with highly customizable filters.\r\n\r\n## Headers\r\n\r\n| Name |  |\r\n| -------- | -------- |\r\n| Content-Type | application/json |\r\n| Accept | application/vnd.vtex.ds.v10+json |\r\n| x-vtex-api-appKey | App Key |\r\n| x-vtex-api-appToken | App Token |\r\n| REST-Range | Defines the collection of documents to be returned. A range within the collection limited by 100 documents per query. |\r\n\r\n\r\n## Querystring\r\n\r\n> Learn more about [Master Data v1 search queries](https://developers.vtex.com/vtex-rest-api/docs/how-the-queries-in-master-data-v1-work).\r\n\r\n| Attribute | What it does |\r\n| -------- | -------- |\r\n| _fields | Fields that will be returned by document |\r\n| _where | Specification of filters |\r\n| _keyword | Search in all fields marked as searchable |\r\n| _sort | Sort order |\r\n\r\n## How to fill the querystring attributes\r\n\r\n1. _fields: Use the field names separated by commas. Ex. `_fields=email,firstName,document`.\r\n2. _where: See the query examples below to learn how to use filters.\r\n3. _keyword: Enter the value you want to query. Use quotes for a partial query. Ex. `_keyword=Maria` or `_keyword=*Maria*`\r\n4. _sort: Use `ASC` value to sort ascending or `DESC` value to sort descending. Ex. `_sort=firstName ASC`.\r\n5. If you want to fetch all fields use the `_all` parameter in the list of response fields. Ex: `_fields=_all`\r\n\r\n\r\n## Query Examples:\r\n\r\n\r\n### Simple filter\r\n\r\n```\r\n/dataentities/CL/search?email=my@email.com\r\n```\r\n\r\n### Complex filter\r\n\r\n```\r\n/dataentities/CL/search?_where=(firstName=Jon OR lastName=Smith) OR (createdIn between 2001-01-01 AND 2016-01-01)\r\n```\r\n\r\n### Filter by range\r\n\r\n#### Date Range\r\n\r\n```\r\n/dataentities/CL/search?_where=createdIn between 2001-01-01 AND 2016-01-01\r\n```\r\n\r\n#### Range numeric fields\r\n\r\n```\r\n/dataentities/CL/search?_where=age between 18 AND 25\r\n```\r\n\r\n### Partial filter\r\n\r\n```\r\n/dataentities/CL/search?firstName=*Maria*\r\n```\r\n\r\n### Filter for null values\r\n\r\n```\r\n/dataentities/CL/search?_where=firstName is null\r\n```\r\n\r\n### Filter for non-null values\r\n\r\n```\r\n/dataentities/CL/search?_where=firstName is not null\r\n```\r\n\r\n### Filter for difference\r\n```\r\n/dataentities/CL/search?_where=firstName<>maria\r\n```\r\n\r\n### Filter greater than or less than\r\n```\r\n/dataentities/CL/search?_where=number>5\r\n/dataentities/CL/search?_where=date<2001-01-01\r\n```',
          headers: {},
        },
        '503': {
          content: {
            'application/json': {
              example: {},
              schema: {
                description:
                  'Wildcard queries temporarily blocked due to excessive usage. Consider adjusting your code to remove them or reduce the rate of search requests with wildcards (*). This temporary block may also be due to excessive use of requests with the parameter `keyword`.',
              },
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Search documents',
      tags: ['Search'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acronym: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{acronym}}')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('email,firstName,document')),
          ),
          _where: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName is not null')),
          ),
          _schema: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{schema}}'))),
          _keyword: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('String to search')),
          ),
          _sort: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('firstName ASC')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/vnd.vtex.ds.v10+json')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-10')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
