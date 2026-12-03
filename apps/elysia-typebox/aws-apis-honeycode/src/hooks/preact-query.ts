import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchcreate', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.batchcreate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchcreate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchcreate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsBatchcreateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchdelete', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.batchdelete.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchdelete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchdelete']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchupdate', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.batchupdate.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupdate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupdate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupdateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/batchupsert', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.batchupsert.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupsert']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['batchupsert']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsBatchupsertMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey(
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

export function getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey>
  >({
    queryKey: getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .import(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkbooksWorkbookIdTablesTableIdImportJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkbooksWorkbookIdTablesTableIdImportJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScreendataMutationKey() {
  return ['screendata', '/screendata', 'POST'] as const
}

export function getPostScreendataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.screendata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.screendata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.screendata.post>[0]
      options?: Parameters<typeof client.screendata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScreendataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.screendata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScreendata<
  TError = Exclude<Awaited<ReturnType<typeof client.screendata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.screendata.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.screendata.post>[0]
          options?: Parameters<typeof client.screendata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScreendataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdMutationKey() {
  return [
    'workbooks',
    '/workbooks/{workbookId}/apps/{appId}/screens/{screenId}/automations/{automationId}',
    'POST',
  ] as const
}

export function getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['apps']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>['automations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .apps(params2)
        .screens(params3)
        .automations(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['apps']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>['automations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey(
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

export function getWorkbooksWorkbookIdTablesTableIdColumnsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey>
  >({
    queryKey: getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkbooksWorkbookIdTablesTableIdColumns<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkbooksWorkbookIdTablesTableIdColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkbooksWorkbookIdTablesTableIdColumns<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkbooksWorkbookIdTablesTableIdColumnsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsListMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/list', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['list']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsListMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkbooksWorkbookIdTablesQueryKey(
  params: Parameters<typeof client.workbooks>[0],
  options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workbooks', '/workbooks/{workbookId}/tables', params, keyArgs] as const
}

export function getWorkbooksWorkbookIdTablesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkbooksWorkbookIdTablesQueryKey>
  >({
    queryKey: getWorkbooksWorkbookIdTablesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkbooksWorkbookIdTables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWorkbooksWorkbookIdTablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWorkbooksWorkbookIdTables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workbooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkbooksWorkbookIdTablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWorkbooksWorkbookIdTablesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsQueryMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/rows/query', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdRowsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdRowsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .rows.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkbooksWorkbookIdTablesTableIdRowsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['rows']['query']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdRowsQueryMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkbooksWorkbookIdTablesTableIdImportMutationKey() {
  return ['workbooks', '/workbooks/{workbookId}/tables/{tableId}/import', 'POST'] as const
}

export function getPostWorkbooksWorkbookIdTablesTableIdImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkbooksWorkbookIdTablesTableIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workbooks(params)
        .tables(params2)
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkbooksWorkbookIdTablesTableIdImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.workbooks>[0],
  params2: Parameters<ReturnType<typeof client.workbooks>['tables']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkbooksWorkbookIdTablesTableIdImportMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
