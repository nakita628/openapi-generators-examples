import { Elysia } from 'elysia'
import {
  CatalogFunctionSchema,
  CatalogFunctionDetailSchema,
  CatalogProviderSchema,
  FunctionMetaSchema,
  RequiredScopesSchema,
  StdErrorSchema,
} from '../../components/schemas'
import { CatalogModel } from './model'

export const catalog = new Elysia()
  .model({
    CatalogFunction: CatalogFunctionSchema,
    CatalogFunctionDetail: CatalogFunctionDetailSchema,
    CatalogProvider: CatalogProviderSchema,
    FunctionMeta: FunctionMetaSchema,
    RequiredScopes: RequiredScopesSchema,
    StdError: StdErrorSchema,
  })
  .get('/catalog/providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatalogModel.getCatalogProvidersQuery,
    response: {
      200: CatalogModel.getCatalogProvidersResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Search the catalog providers',
      description:
        'Returns the APIs Nango supports, with what an agent needs to pick one and set it up. Requires an environment API key.',
      operationId: 'getCatalogProviders',
    },
  })
  .get('/catalog/providers/:provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogModel.getCatalogProvidersByProviderParams,
    response: {
      200: CatalogModel.getCatalogProvidersByProviderResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get a catalog provider',
      description:
        'Returns one provider from the catalog by its slug. Requires an environment API key.',
      operationId: 'getCatalogProvidersByProvider',
    },
  })
  .get('/catalog/providers/:provider/functions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatalogModel.getCatalogProvidersByProviderFunctionsParams,
    query: CatalogModel.getCatalogProvidersByProviderFunctionsQuery,
    response: {
      200: CatalogModel.getCatalogProvidersByProviderFunctionsResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: "List a catalog provider's functions",
      description:
        'Returns the prebuilt functions Nango offers for a provider. Requires an environment API key.',
      operationId: 'getCatalogProvidersByProviderFunctions',
    },
  })
  .get('/catalog/providers/:provider/functions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatalogModel.getCatalogProvidersByProviderFunctionsByNameParams,
    query: CatalogModel.getCatalogProvidersByProviderFunctionsByNameQuery,
    response: {
      200: CatalogModel.getCatalogProvidersByProviderFunctionsByNameResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get a catalog function',
      description:
        'Returns one prebuilt function with its input and output schemas. Requires an environment API key.',
      operationId: 'getCatalogProvidersByProviderFunctionsByName',
    },
  })
