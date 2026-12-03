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

export function getApiKey() {
  return ['api'] as const
}

export function getApiStatusQueryKey() {
  return ['api', '/api/status'] as const
}

export function getApiStatusQueryOptions(options?: Parameters<typeof client.api.status.get>[0]) {
  return {
    queryKey: getApiStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
          ReturnType<typeof getApiStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.status.get({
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

export function getPostApiFleetAgentsEnrollMutationKey() {
  return ['api', '/api/fleet/agents/enroll', 'POST'] as const
}

export function getPostApiFleetAgentsEnrollMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.fleet.agents.enroll.post>[0]
      options: Parameters<typeof client.api.fleet.agents.enroll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetAgentsEnrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet.agents.enroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetAgentsEnroll<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.fleet.agents.enroll.post>[0]
            options: Parameters<typeof client.api.fleet.agents.enroll.post>[1]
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
  const mutationDefaults = getPostApiFleetAgentsEnrollMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiFleetAgentsIdCheckinMutationKey() {
  return ['api', '/api/fleet/agents/{id}/checkin', 'POST'] as const
}

export function getPostApiFleetAgentsIdCheckinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetAgentsIdCheckinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet
        .agents(toValue(params))
        .checkin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetAgentsIdCheckin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[1]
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
  const mutationDefaults = getPostApiFleetAgentsIdCheckinMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiFleetAgentsIdAcksMutationKey() {
  return ['api', '/api/fleet/agents/{id}/acks', 'POST'] as const
}

export function getPostApiFleetAgentsIdAcksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetAgentsIdAcksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet
        .agents(toValue(params))
        .acks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetAgentsIdAcks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[1]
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
  const mutationDefaults = getPostApiFleetAgentsIdAcksMutationOptions<TError, TOnMutateResult>(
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

export function getApiFleetArtifactsIdSha2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.artifacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0]>,
) {
  return ['api', '/api/fleet/artifacts/{id}/{sha2}', toValue(params), toValue(params2)] as const
}

export function getApiFleetArtifactsIdSha2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.artifacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFleetArtifactsIdSha2QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fleet
        .artifacts(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFleetArtifactsIdSha2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.artifacts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFleetArtifactsIdSha2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFleetArtifactsIdSha2QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fleet
          .artifacts(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFleetUploadsMutationKey() {
  return ['api', '/api/fleet/uploads', 'POST'] as const
}

export function getPostApiFleetUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.fleet.uploads.post>[0]
      options?: Parameters<typeof client.api.fleet.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.fleet.uploads.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.fleet.uploads.post>[0]
            options?: Parameters<typeof client.api.fleet.uploads.post>[1]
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
  const mutationDefaults = getPostApiFleetUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiFleetUploadsIdChunkNumMutationKey() {
  return ['api', '/api/fleet/uploads/{id}/{chunkNum}', 'PUT'] as const
}

export function getPutApiFleetUploadsIdChunkNumMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.uploads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.fleet.uploads>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiFleetUploadsIdChunkNumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet
        .uploads(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiFleetUploadsIdChunkNum<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.uploads>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.fleet.uploads>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[1]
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
  const mutationDefaults = getPutApiFleetUploadsIdChunkNumMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostApiFleetUploadsIdMutationKey() {
  return ['api', '/api/fleet/uploads/{id}', 'POST'] as const
}

export function getPostApiFleetUploadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.uploads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetUploadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet.uploads(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetUploadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.uploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[1]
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
  const mutationDefaults = getPostApiFleetUploadsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFleetFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.file>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fleet/file/{id}', toValue(params), keyArgs] as const
}

export function getApiFleetFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.file>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFleetFileIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fleet
        .file(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFleetFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.file>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFleetFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFleetFileIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fleet
          .file(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiFleetAgentsIdAuditUnenrollMutationKey() {
  return ['api', '/api/fleet/agents/{id}/audit/unenroll', 'POST'] as const
}

export function getPostApiFleetAgentsIdAuditUnenrollMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFleetAgentsIdAuditUnenrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.fleet
        .agents(toValue(params))
        .audit.unenroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiFleetAgentsIdAuditUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fleet.agents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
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
  const mutationDefaults = getPostApiFleetAgentsIdAuditUnenrollMutationOptions<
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
