import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getScreendataKey() {
  return ['screendata'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getWorkbooksKey() {
  return ['workbooks'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchcreate', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsBatchcreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchcreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchcreate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.batchcreate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchdelete', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsBatchdelete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchdelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchdelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.batchdelete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchupdate', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsBatchupdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupdate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.batchupdate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchupsert', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsBatchupsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.batchupsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkbooksWorkbookIdTablesTableIdImportJobIdKey(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0],
) {
  return [
    'workbooks',
    '/workbooks/{workbookId}/tables/{tableId}/import/{jobId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetWorkbooksWorkbookIdTablesTableIdImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesTableIdImportJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .import(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkbooksWorkbookIdTablesTableIdImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesTableIdImportJobIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .import(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScreendataKey() {
  return ['screendata', '/screendata', 'POST'] as const
}

export function usePostScreendata<
  TError = Exclude<Awaited<ReturnType<typeof client.screendata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.screendata.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.screendata.post>[0]
      options?: Parameters<typeof client.screendata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScreendataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.screendata.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.screendata.post>[0]
        options?: Parameters<typeof client.screendata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.screendata.post>[0]
            options?: Parameters<typeof client.screendata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.screendata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdKey() {
  return [
    'workbooks',
    '/workbooks/{workbookId}/apps/{appId}/screens/{screenId}/automations/{automationId}',
    'POST',
  ] as const
}

export function usePostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
          >['automations']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['apps']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>['automations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
              >['automations']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
            >['automations']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
            >['automations']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
              >['automations']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
            >['automations']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
            >['automations']
          >['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
                >['automations']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']
                >['automations']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .apps(params2)
          .screens(params3)
          .automations(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkbooksWorkbookIdTablesTableIdColumnsKey(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workbooks',
    '/workbooks/{workbookId}/tables/{tableId}/columns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetWorkbooksWorkbookIdTablesTableIdColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesTableIdColumnsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkbooksWorkbookIdTablesTableIdColumns<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesTableIdColumnsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .columns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsListKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/list', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkbooksWorkbookIdTablesKey(
  params: Parameters<typeof client.workbooks>[0],
  options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workbooks', '/workbooks/{workbookId}/tables', params, keyArgs] as const
}

export function useGetWorkbooksWorkbookIdTables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workbooks(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkbooksWorkbookIdTables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkbooksWorkbookIdTablesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workbooks(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsQueryKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/query', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdRowsQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .rows.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWorkbooksWorkbookIdTablesTableIdImportKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/import', 'POST'] as const
}

export function usePostWorkbooksWorkbookIdTablesTableIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkbooksWorkbookIdTablesTableIdImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workbooks(params)
          .tables(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
