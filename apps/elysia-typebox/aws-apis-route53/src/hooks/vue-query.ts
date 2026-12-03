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

export function get_20130401Key() {
  return ['2013-04-01'] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/activate', 'POST'] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(toValue(params))(toValue(params2))
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401KeysigningkeyHostedZoneIdNameActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
                >['activate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['activate']['post']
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
  const mutationDefaults = getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationOptions<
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

export function getPost20130401HostedzoneIdAssociatevpcMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/associatevpc', 'POST'] as const
}

export function getPost20130401HostedzoneIdAssociatevpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdAssociatevpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .associatevpc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdAssociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdAssociatevpcMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401CidrcollectionCidrCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/cidrcollection/{CidrCollectionId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20130401CidrcollectionCidrCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401CidrcollectionCidrCollectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401CidrcollectionCidrCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401CidrcollectionCidrCollectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20130401CidrcollectionCidrCollectionIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401CidrcollectionCidrCollectionIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'POST'] as const
}

export function getPost20130401CidrcollectionCidrCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401CidrcollectionCidrCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']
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
  const mutationDefaults = getPost20130401CidrcollectionCidrCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20130401CidrcollectionCidrCollectionIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'DELETE'] as const
}

export function getDelete20130401CidrcollectionCidrCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401CidrcollectionCidrCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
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
  const mutationDefaults = getDelete20130401CidrcollectionCidrCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdRrsetIndexMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset/', 'POST'] as const
}

export function getPost20130401HostedzoneIdRrsetIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdRrsetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .rrset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdRrsetIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdRrsetIndexMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401TagsResourceTypeResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0]>,
) {
  return [
    '2013-04-01',
    '/2013-04-01/tags/{ResourceType}/{ResourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20130401TagsResourceTypeResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401TagsResourceTypeResourceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .tags(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TagsResourceTypeResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TagsResourceTypeResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401TagsResourceTypeResourceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .tags(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401TagsResourceTypeResourceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}/{ResourceId}', 'POST'] as const
}

export function getPost20130401TagsResourceTypeResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TagsResourceTypeResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .tags(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TagsResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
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
  const mutationDefaults = getPost20130401TagsResourceTypeResourceIdMutationOptions<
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

export function get20130401CidrcollectionQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/cidrcollection', keyArgs] as const
}

export function get20130401CidrcollectionQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0],
) {
  return {
    queryKey: get20130401CidrcollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].cidrcollection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Cidrcollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401CidrcollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401CidrcollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].cidrcollection.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401CidrcollectionMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection', 'POST'] as const
}

export function getPost20130401CidrcollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401CidrcollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].cidrcollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Cidrcollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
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
  const mutationDefaults = getPost20130401CidrcollectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HealthcheckQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/healthcheck', keyArgs] as const
}

export function get20130401HealthcheckQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0],
) {
  return {
    queryKey: get20130401HealthcheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Healthcheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HealthcheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HealthcheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].healthcheck.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401HealthcheckMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck', 'POST'] as const
}

export function getPost20130401HealthcheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HealthcheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].healthcheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Healthcheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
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
  const mutationDefaults = getPost20130401HealthcheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HostedzoneQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone', keyArgs] as const
}

export function get20130401HostedzoneQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0],
) {
  return {
    queryKey: get20130401HostedzoneQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].hostedzone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Hostedzone<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HostedzoneQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].hostedzone.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone', 'POST'] as const
}

export function getPost20130401HostedzoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].hostedzone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Hostedzone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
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
  const mutationDefaults = getPost20130401HostedzoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401KeysigningkeyMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey', 'POST'] as const
}

export function getPost20130401KeysigningkeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].keysigningkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Keysigningkey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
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
  const mutationDefaults = getPost20130401KeysigningkeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401QueryloggingconfigQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', keyArgs] as const
}

export function get20130401QueryloggingconfigQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0],
) {
  return {
    queryKey: get20130401QueryloggingconfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].queryloggingconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Queryloggingconfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401QueryloggingconfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401QueryloggingconfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].queryloggingconfig.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401QueryloggingconfigMutationKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', 'POST'] as const
}

export function getPost20130401QueryloggingconfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401QueryloggingconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].queryloggingconfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Queryloggingconfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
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
  const mutationDefaults = getPost20130401QueryloggingconfigMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401DelegationsetQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/delegationset', keyArgs] as const
}

export function get20130401DelegationsetQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0],
) {
  return {
    queryKey: get20130401DelegationsetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].delegationset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Delegationset<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401DelegationsetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401DelegationsetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].delegationset.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401DelegationsetMutationKey() {
  return ['2013-04-01', '/2013-04-01/delegationset', 'POST'] as const
}

export function getPost20130401DelegationsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401DelegationsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].delegationset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Delegationset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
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
  const mutationDefaults = getPost20130401DelegationsetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy', 'POST'] as const
}

export function getPost20130401TrafficpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Trafficpolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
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
  const mutationDefaults = getPost20130401TrafficpolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyinstanceMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance', 'POST'] as const
}

export function getPost20130401TrafficpolicyinstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyinstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Trafficpolicyinstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
            options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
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
  const mutationDefaults = getPost20130401TrafficpolicyinstanceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}', 'POST'] as const
}

export function getPost20130401TrafficpolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HostedzoneIdAuthorizevpcassociationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/hostedzone/{Id}/authorizevpcassociation',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20130401HostedzoneIdAuthorizevpcassociationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20130401HostedzoneIdAuthorizevpcassociationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .authorizevpcassociation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzoneIdAuthorizevpcassociation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2013-04-01']['hostedzone']
                >['authorizevpcassociation']['get']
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
                  (typeof client)['2013-04-01']['hostedzone']
                >['authorizevpcassociation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzoneIdAuthorizevpcassociationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20130401HostedzoneIdAuthorizevpcassociationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(toValue(params))
          .authorizevpcassociation.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdAuthorizevpcassociationMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/authorizevpcassociation', 'POST'] as const
}

export function getPost20130401HostedzoneIdAuthorizevpcassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdAuthorizevpcassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .authorizevpcassociation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdAuthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2013-04-01']['hostedzone']
                >['authorizevpcassociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdAuthorizevpcassociationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationKey() {
  return [
    '2013-04-01',
    '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/deactivate',
    'POST',
  ] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(toValue(params))(toValue(params2))
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401KeysigningkeyHostedZoneIdNameDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
                >['deactivate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['deactivate']['post']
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
  const mutationDefaults = getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationOptions<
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

export function get20130401HealthcheckHealthCheckIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', toValue(params)] as const
}

export function get20130401HealthcheckHealthCheckIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401HealthcheckHealthCheckIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HealthcheckHealthCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HealthcheckHealthCheckIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HealthcheckHealthCheckIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401HealthcheckHealthCheckIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'POST'] as const
}

export function getPost20130401HealthcheckHealthCheckIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HealthcheckHealthCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']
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
  const mutationDefaults = getPost20130401HealthcheckHealthCheckIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20130401HealthcheckHealthCheckIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'DELETE'] as const
}

export function getDelete20130401HealthcheckHealthCheckIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401HealthcheckHealthCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']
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
  const mutationDefaults = getDelete20130401HealthcheckHealthCheckIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HostedzoneIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', toValue(params)] as const
}

export function get20130401HostedzoneIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401HostedzoneIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HostedzoneIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'POST'] as const
}

export function getPost20130401HostedzoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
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
  const mutationDefaults = getPost20130401HostedzoneIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20130401HostedzoneIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'DELETE'] as const
}

export function getDelete20130401HostedzoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401HostedzoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']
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
  const mutationDefaults = getDelete20130401HostedzoneIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20130401KeysigningkeyHostedZoneIdNameMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}', 'DELETE'] as const
}

export function getDelete20130401KeysigningkeyHostedZoneIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401KeysigningkeyHostedZoneIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401KeysigningkeyHostedZoneIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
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
  const mutationDefaults = getDelete20130401KeysigningkeyHostedZoneIdNameMutationOptions<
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

export function get20130401QueryloggingconfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', toValue(params)] as const
}

export function get20130401QueryloggingconfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401QueryloggingconfigIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .queryloggingconfig(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401QueryloggingconfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401QueryloggingconfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401QueryloggingconfigIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .queryloggingconfig(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20130401QueryloggingconfigIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', 'DELETE'] as const
}

export function getDelete20130401QueryloggingconfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401QueryloggingconfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .queryloggingconfig(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401QueryloggingconfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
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
  const mutationDefaults = getDelete20130401QueryloggingconfigIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401DelegationsetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['delegationset']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', toValue(params)] as const
}

export function get20130401DelegationsetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['delegationset']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401DelegationsetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .delegationset(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401DelegationsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['delegationset']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401DelegationsetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401DelegationsetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .delegationset(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelete20130401DelegationsetIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', 'DELETE'] as const
}

export function getDelete20130401DelegationsetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['delegationset']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401DelegationsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .delegationset(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401DelegationsetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['delegationset']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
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
  const mutationDefaults = getDelete20130401DelegationsetIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyIdVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
) {
  return [
    '2013-04-01',
    '/2013-04-01/trafficpolicy/{Id}/{Version}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20130401TrafficpolicyIdVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401TrafficpolicyIdVersionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyIdVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401TrafficpolicyIdVersionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicy(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyIdVersionMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'POST'] as const
}

export function getPost20130401TrafficpolicyIdVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyIdVersionMutationOptions<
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

export function getDelete20130401TrafficpolicyIdVersionMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'DELETE'] as const
}

export function getDelete20130401TrafficpolicyIdVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401TrafficpolicyIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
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
  const mutationDefaults = getDelete20130401TrafficpolicyIdVersionMutationOptions<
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

export function get20130401TrafficpolicyinstanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', toValue(params)] as const
}

export function get20130401TrafficpolicyinstanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401TrafficpolicyinstanceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TrafficpolicyinstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyinstanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401TrafficpolicyinstanceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicyinstance(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyinstanceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'POST'] as const
}

export function getPost20130401TrafficpolicyinstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyinstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyinstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20130401TrafficpolicyinstanceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'DELETE'] as const
}

export function getDelete20130401TrafficpolicyinstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401TrafficpolicyinstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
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
  const mutationDefaults = getDelete20130401TrafficpolicyinstanceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdDeauthorizevpcassociationMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/deauthorizevpcassociation', 'POST'] as const
}

export function getPost20130401HostedzoneIdDeauthorizevpcassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDeauthorizevpcassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .deauthorizevpcassociation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDeauthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['2013-04-01']['hostedzone']
                >['deauthorizevpcassociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['deauthorizevpcassociation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['deauthorizevpcassociation']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDeauthorizevpcassociationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdDisableDnssecMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disable-dnssec', 'POST'] as const
}

export function getPost20130401HostedzoneIdDisableDnssecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDisableDnssecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        ['disable-dnssec'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDisableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDisableDnssecMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdDisassociatevpcMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disassociatevpc', 'POST'] as const
}

export function getPost20130401HostedzoneIdDisassociatevpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDisassociatevpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .disassociatevpc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDisassociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDisassociatevpcMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdEnableDnssecMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/enable-dnssec', 'POST'] as const
}

export function getPost20130401HostedzoneIdEnableDnssecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdEnableDnssecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        ['enable-dnssec'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdEnableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdEnableDnssecMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401AccountlimitTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['accountlimit']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/accountlimit/{Type}', toValue(params)] as const
}

export function get20130401AccountlimitTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['accountlimit']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401AccountlimitTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .accountlimit(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401AccountlimitType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['accountlimit']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401AccountlimitTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401AccountlimitTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .accountlimit(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401ChangeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['change']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/change/{Id}', toValue(params)] as const
}

export function get20130401ChangeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['change']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401ChangeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .change(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401ChangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['change']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401ChangeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401ChangeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .change(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401CheckeriprangesQueryKey() {
  return ['2013-04-01', '/2013-04-01/checkeripranges'] as const
}

export function get20130401CheckeriprangesQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0],
) {
  return {
    queryKey: get20130401CheckeriprangesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].checkeripranges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Checkeripranges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401CheckeriprangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401CheckeriprangesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].checkeripranges.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzoneIdDnssecQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/dnssec', toValue(params)] as const
}

export function get20130401HostedzoneIdDnssecQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401HostedzoneIdDnssecQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .dnssec.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzoneIdDnssec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzoneIdDnssecQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HostedzoneIdDnssecQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(toValue(params))
          .dnssec.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401GeolocationQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocation', keyArgs] as const
}

export function get20130401GeolocationQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0],
) {
  return {
    queryKey: get20130401GeolocationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].geolocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Geolocation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401GeolocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401GeolocationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].geolocation.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HealthcheckcountQueryKey() {
  return ['2013-04-01', '/2013-04-01/healthcheckcount'] as const
}

export function get20130401HealthcheckcountQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0],
) {
  return {
    queryKey: get20130401HealthcheckcountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].healthcheckcount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Healthcheckcount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HealthcheckcountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HealthcheckcountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].healthcheckcount.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
) {
  return [
    '2013-04-01',
    '/2013-04-01/healthcheck/{HealthCheckId}/lastfailurereason',
    toValue(params),
  ] as const
}

export function get20130401HealthcheckHealthCheckIdLastfailurereasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(toValue(params))
        .lastfailurereason.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HealthcheckHealthCheckIdLastfailurereason<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(toValue(params))
          .lastfailurereason.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HealthcheckHealthCheckIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}/status', toValue(params)] as const
}

export function get20130401HealthcheckHealthCheckIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401HealthcheckHealthCheckIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HealthcheckHealthCheckIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HealthcheckHealthCheckIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HealthcheckHealthCheckIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .healthcheck(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzonecountQueryKey() {
  return ['2013-04-01', '/2013-04-01/hostedzonecount'] as const
}

export function get20130401HostedzonecountQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0],
) {
  return {
    queryKey: get20130401HostedzonecountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].hostedzonecount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Hostedzonecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzonecountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HostedzonecountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].hostedzonecount.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzonelimitIdTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0]
  >,
) {
  return [
    '2013-04-01',
    '/2013-04-01/hostedzonelimit/{Id}/{Type}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20130401HostedzonelimitIdTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401HostedzonelimitIdTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .hostedzonelimit(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzonelimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzonelimitIdTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HostedzonelimitIdTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .hostedzonelimit(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401ReusabledelegationsetlimitIdTypeQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0]
  >,
) {
  return [
    '2013-04-01',
    '/2013-04-01/reusabledelegationsetlimit/{Id}/{Type}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get20130401ReusabledelegationsetlimitIdTypeQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401ReusabledelegationsetlimitIdTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .reusabledelegationsetlimit(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401ReusabledelegationsetlimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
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
                  ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401ReusabledelegationsetlimitIdTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20130401ReusabledelegationsetlimitIdTypeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .reusabledelegationsetlimit(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancecountQueryKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstancecount'] as const
}

export function get20130401TrafficpolicyinstancecountQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0],
) {
  return {
    queryKey: get20130401TrafficpolicyinstancecountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstancecount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Trafficpolicyinstancecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyinstancecountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TrafficpolicyinstancecountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstancecount.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/cidrcollection/{CidrCollectionId}/cidrblocks',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20130401CidrcollectionCidrCollectionIdCidrblocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(toValue(params))
        .cidrblocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401CidrcollectionCidrCollectionIdCidrblocks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .cidrcollection(toValue(params))
          .cidrblocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401GeolocationsQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocations', keyArgs] as const
}

export function get20130401GeolocationsQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0],
) {
  return {
    queryKey: get20130401GeolocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].geolocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Geolocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401GeolocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401GeolocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].geolocations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzonesbynameQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyname', keyArgs] as const
}

export function get20130401HostedzonesbynameQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0],
) {
  return {
    queryKey: get20130401HostedzonesbynameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].hostedzonesbyname.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Hostedzonesbyname<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzonesbynameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HostedzonesbynameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].hostedzonesbyname.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzonesbyvpcVpcidVpcregionQueryKey(
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyvpc#vpcid&vpcregion', keyArgs] as const
}

export function get20130401HostedzonesbyvpcVpcidVpcregionQueryOptions(
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0],
) {
  return {
    queryKey: get20130401HostedzonesbyvpcVpcidVpcregionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzonesbyvpcVpcidVpcregion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzonesbyvpcVpcidVpcregionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401HostedzonesbyvpcVpcidVpcregionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401HostedzoneIdRrsetQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset', toValue(params), keyArgs] as const
}

export function get20130401HostedzoneIdRrsetQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0],
) {
  return {
    queryKey: computed(() => get20130401HostedzoneIdRrsetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(toValue(params))
        .rrset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401HostedzoneIdRrset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401HostedzoneIdRrsetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401HostedzoneIdRrsetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .hostedzone(toValue(params))
          .rrset.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130401TagsResourceTypeMutationKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}', 'POST'] as const
}

export function getPost20130401TagsResourceTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TagsResourceTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TagsResourceType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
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
  const mutationDefaults = getPost20130401TagsResourceTypeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401TrafficpoliciesQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicies', keyArgs] as const
}

export function get20130401TrafficpoliciesQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0],
) {
  return {
    queryKey: get20130401TrafficpoliciesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].trafficpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Trafficpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TrafficpoliciesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].trafficpolicies.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances', keyArgs] as const
}

export function get20130401TrafficpolicyinstancesQueryOptions(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0],
) {
  return {
    queryKey: get20130401TrafficpolicyinstancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130401Trafficpolicyinstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyinstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TrafficpolicyinstancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstances.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesHostedzoneIdQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances/hostedzone#id', keyArgs] as const
}

export function get20130401TrafficpolicyinstancesHostedzoneIdQueryOptions(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0],
) {
  return {
    queryKey: get20130401TrafficpolicyinstancesHostedzoneIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
        'hostedzone#id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TrafficpolicyinstancesHostedzoneId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyinstancesHostedzoneIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TrafficpolicyinstancesHostedzoneIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
          'hostedzone#id'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/trafficpolicyinstances/trafficpolicy#id&version',
    keyArgs,
  ] as const
}

export function get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryOptions(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0],
) {
  return {
    queryKey: get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
        'trafficpolicy#id&version'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TrafficpolicyinstancesTrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
          'trafficpolicy#id&version'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TrafficpoliciesIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/trafficpolicies/{Id}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function get20130401TrafficpoliciesIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20130401TrafficpoliciesIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicies(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TrafficpoliciesIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TrafficpoliciesIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20130401TrafficpoliciesIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01']
          .trafficpolicies(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype',
    keyArgs,
  ] as const
}

export function get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryOptions(
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0],
) {
  return {
    queryKey: get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-04-01'][
        'testdnsanswer#hostedzoneid&recordname&recordtype'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130401TestdnsanswerHostedzoneidRecordnameRecordtype<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-04-01'][
          'testdnsanswer#hostedzoneid&recordname&recordtype'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
