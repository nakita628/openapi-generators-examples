import { Elysia, t } from 'elysia'
import {
  AliasModelSchema,
  CreateAliasModelSchema,
  CreateAliasResponseModelSchema,
  DestinationModelSchema,
  GetAliasesModelSchema,
  MetaTagModelSchema,
  SnippetModelSchema,
} from '../../components/schemas'
import { AliasesModel } from './model'

export const aliases = new Elysia()
  .model({
    AliasModel: AliasModelSchema,
    CreateAliasModel: CreateAliasModelSchema,
    CreateAliasResponseModel: CreateAliasResponseModelSchema,
    DestinationModel: DestinationModelSchema,
    GetAliasesModel: GetAliasesModelSchema,
    MetaTagModel: MetaTagModelSchema,
    SnippetModel: SnippetModelSchema,
  })
  .get('/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.GetAliasQuery,
    response: { 200: 'AliasModel' },
    detail: {
      tags: ['Alias'],
      summary: 'Get alias',
      description:
        'Get detailed information for a single alias by providing its alias and domain name',
      operationId: 'GetAlias',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/aliases', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.UpdateAliasQuery,
    body: 'CreateAliasModel',
    response: { 200: t.Void() },
    detail: {
      tags: ['Alias'],
      summary: 'Update alias',
      description:
        "Update a single short URL by providing its alias and domain as a parameter, and the data you wish to update in the body of the request. If no domain is provided you will receive the alias found attached to the Short.fyi domain (if it exists and is linked to your account!)\n\n ### NOTE: \n\n ( * )If you add a metatag or a snippet with a same name to an alias and the domain it's related to, the value will be taken from the alias and not the domain \n\n ( ** ) When you update any array property (like destinations) the block is updated **completely** so you have to specify the old records to avoid deleting them\n\n ( *** ) The method updates only the specified properties so if there was no change in one of them you don't have to send it.",
      operationId: 'UpdateAlias',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/aliases', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.CreateAliasQuery,
    body: 'CreateAliasModel',
    response: { 200: 'CreateAliasResponseModel' },
    detail: {
      tags: ['Alias'],
      summary: 'Create alias',
      description:
        'This POST method creates a new alias under a specified domain. If no domain is specified in the request the alias will be attached to the default domain Short.fyi \n\n **NOTE:** You can override the domain level Meta Tags and Tracking Snippets by specifying them for each URL. Any variables you add to a specific URL will always override domain level settings.',
      operationId: 'CreateAlias',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.DeleteAliasQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Alias'],
      summary: 'Delete alias',
      description:
        'Deletes a single alias by providing alias and domain. If no domain is provided the API will search for the matching alias within the Short.fyi domain',
      operationId: 'DeleteAlias',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/aliases/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.GetAliasesQuery,
    response: { 200: 'GetAliasesModel' },
    detail: {
      tags: ['Alias'],
      summary: 'Get aliases by domain',
      description:
        'Obtain a list of all alias names associated with your account and given domain. Result array is in descending order by creation date. \n\n If no domain is specified you will receive a list of all the alias names you have created using the Short.fyi domain. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      operationId: 'GetAliases',
      security: [{ ApiKeyAuth: [] }],
    },
  })
