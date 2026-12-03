import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiStatusQueryKey() {
  return ['api', '/api/status'] as const
}

export function getApiStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStatusQueryKey>
  >({
    queryKey: getApiStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiFleetAgentsEnroll<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetAgentsEnrollMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.fleet.agents>[0]) {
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
      const { data, error } = await client.api.fleet.agents(params).checkin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFleetAgentsIdCheckin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.fleet.agents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetAgentsIdCheckinMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.fleet.agents>[0]) {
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
      const { data, error } = await client.api.fleet.agents(params).acks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFleetAgentsIdAcks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.fleet.agents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetAgentsIdAcksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFleetArtifactsIdSha2QueryKey(
  params: Parameters<typeof client.api.fleet.artifacts>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
) {
  return ['api', '/api/fleet/artifacts/{id}/{sha2}', params, params2] as const
}

export function getApiFleetArtifactsIdSha2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.artifacts>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFleetArtifactsIdSha2QueryKey>
  >({
    queryKey: getApiFleetArtifactsIdSha2QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fleet
        .artifacts(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiFleetArtifactsIdSha2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.fleet.artifacts>[0],
  params2: () => Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFleetArtifactsIdSha2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiFleetArtifactsIdSha2QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostApiFleetUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetUploadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.api.fleet.uploads>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.uploads>>[0],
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
      const { data, error } = await client.api.fleet.uploads(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiFleetUploadsIdChunkNum<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.fleet.uploads>[0],
  params2: () => Parameters<ReturnType<typeof client.api.fleet.uploads>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiFleetUploadsIdChunkNumMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.api.fleet.uploads>[0]) {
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
      const { data, error } = await client.api.fleet.uploads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFleetUploadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.fleet.uploads>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetUploadsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFleetFileIdQueryKey(
  params: Parameters<typeof client.api.fleet.file>[0],
  options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fleet/file/{id}', params, keyArgs] as const
}

export function getApiFleetFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.file>[0],
  options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFleetFileIdQueryKey>
  >({
    queryKey: getApiFleetFileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fleet
        .file(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiFleetFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.fleet.file>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFleetFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFleetFileIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.api.fleet.agents>[0]) {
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
        .agents(params)
        .audit.unenroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFleetAgentsIdAuditUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.fleet.agents>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiFleetAgentsIdAuditUnenrollMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
