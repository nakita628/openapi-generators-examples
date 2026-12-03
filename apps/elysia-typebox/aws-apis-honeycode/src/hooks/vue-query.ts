import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchcreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchcreate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchdelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchdelete']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupdate']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupsert']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.workbooks>['tables']
              >['rows']['batchupsert']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0]
  >,
) {
  return [
    'workbooks',
    '/workbooks/{workbookId}/tables/{tableId}/import/{jobId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workbooks(toValue(params))
        .tables(toValue(params2))
        .import(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkbooksWorkbookIdTablesTableIdImportJobIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workbooks(toValue(params))
          .tables(toValue(params2))
          .import(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.screendata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.screendata.post>[0]
            options?: Parameters<typeof client.screendata.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['apps']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>['automations']
    >[0]
  >,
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
        .workbooks(toValue(params))
        .apps(toValue(params2))
        .screens(toValue(params3))
        .automations(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['apps']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.workbooks>['apps']>['screens']>['automations']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'workbooks',
    '/workbooks/{workbookId}/tables/{tableId}/columns',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getWorkbooksWorkbookIdTablesTableIdColumnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workbooks(toValue(params))
        .tables(toValue(params2))
        .columns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workbooks>['tables']>['columns']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getWorkbooksWorkbookIdTablesTableIdColumnsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workbooks(toValue(params))
          .tables(toValue(params2))
          .columns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workbooks', '/workbooks/{workbookId}/tables', toValue(params), keyArgs] as const
}

export function getWorkbooksWorkbookIdTablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  options?: Parameters<ReturnType<typeof client.workbooks>['tables']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkbooksWorkbookIdTablesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workbooks(toValue(params))
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workbooks>['tables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkbooksWorkbookIdTablesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getWorkbooksWorkbookIdTablesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workbooks(toValue(params))
          .tables.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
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
        .workbooks(toValue(params))
        .tables(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.workbooks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workbooks>['tables']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.workbooks>['tables']>['import']['post']
              >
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
        { mutationFn?: unknown }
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
