import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiStatusKey() {
  return ['api', '/api/status'] as const
}

export function useGetApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFleetAgentsEnrollKey() {
  return ['api', '/api/fleet/agents/enroll', 'POST'] as const
}

export function usePostApiFleetAgentsEnroll<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.fleet.agents.enroll.post>[0]
      options: Parameters<typeof client.api.fleet.agents.enroll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetAgentsEnrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.fleet.agents.enroll.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.fleet.agents.enroll.post>[0]
        options: Parameters<typeof client.api.fleet.agents.enroll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.fleet.agents.enroll.post>[0]
            options: Parameters<typeof client.api.fleet.agents.enroll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet.agents.enroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFleetAgentsIdCheckinKey() {
  return ['api', '/api/fleet/agents/{id}/checkin', 'POST'] as const
}

export function usePostApiFleetAgentsIdCheckin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetAgentsIdCheckinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.fleet.agents>['checkin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet
          .agents(params)
          .checkin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFleetAgentsIdAcksKey() {
  return ['api', '/api/fleet/agents/{id}/acks', 'POST'] as const
}

export function usePostApiFleetAgentsIdAcks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetAgentsIdAcksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.agents>['acks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.fleet.agents>['acks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet
          .agents(params)
          .acks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFleetArtifactsIdSha2Key(
  params: Parameters<typeof client.api.fleet.artifacts>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
) {
  return ['api', '/api/fleet/artifacts/{id}/{sha2}', params, params2] as const
}

export function useGetApiFleetArtifactsIdSha2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.artifacts>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFleetArtifactsIdSha2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.fleet.artifacts(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFleetArtifactsIdSha2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.artifacts>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.artifacts>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFleetArtifactsIdSha2Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.artifacts>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.fleet.artifacts(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFleetUploadsKey() {
  return ['api', '/api/fleet/uploads', 'POST'] as const
}

export function usePostApiFleetUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.fleet.uploads.post>[0]
      options?: Parameters<typeof client.api.fleet.uploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.fleet.uploads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.fleet.uploads.post>[0]
        options?: Parameters<typeof client.api.fleet.uploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.fleet.uploads.post>[0]
            options?: Parameters<typeof client.api.fleet.uploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet.uploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiFleetUploadsIdChunkNumKey() {
  return ['api', '/api/fleet/uploads/{id}/{chunkNum}', 'PUT'] as const
}

export function usePutApiFleetUploadsIdChunkNum<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.uploads>[0],
  params2: Parameters<ReturnType<typeof client.api.fleet.uploads>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiFleetUploadsIdChunkNumKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.api.fleet.uploads>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet
          .uploads(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFleetUploadsIdKey() {
  return ['api', '/api/fleet/uploads/{id}', 'POST'] as const
}

export function usePostApiFleetUploadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.uploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetUploadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.uploads>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.fleet.uploads>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet.uploads(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFleetFileIdKey(
  params: Parameters<typeof client.api.fleet.file>[0],
  options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fleet/file/{id}', params, keyArgs] as const
}

export function useGetApiFleetFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFleetFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.fleet.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFleetFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.file>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.fleet.file>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiFleetFileIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.fleet.file>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.fleet.file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFleetAgentsIdAuditUnenrollKey() {
  return ['api', '/api/fleet/agents/{id}/audit/unenroll', 'POST'] as const
}

export function usePostApiFleetAgentsIdAuditUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fleet.agents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFleetAgentsIdAuditUnenrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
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
              ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.fleet.agents>['audit']['unenroll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.fleet
          .agents(params)
          .audit.unenroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
