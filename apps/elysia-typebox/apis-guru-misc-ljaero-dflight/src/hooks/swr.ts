import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getUsKey() {
  return ['us'] as const
}

export function getPostUsV1AerodromesDistanceQueryKey() {
  return ['us', '/us/v1/aerodromes/distance-query', 'POST'] as const
}

export function usePostUsV1AerodromesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AerodromesDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.aerodromes['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1AerodromesPolygonQueryKey() {
  return ['us', '/us/v1/aerodromes/polygon-query', 'POST'] as const
}

export function usePostUsV1AerodromesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AerodromesPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.aerodromes['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1AerodromesRouteQueryKey() {
  return ['us', '/us/v1/aerodromes/route-query', 'POST'] as const
}

export function usePostUsV1AerodromesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AerodromesRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.aerodromes['route-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1AirspaceDistanceQueryKey() {
  return ['us', '/us/v1/airspace/distance-query', 'POST'] as const
}

export function usePostUsV1AirspaceDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AirspaceDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.airspace['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1AirspacePolygonQueryKey() {
  return ['us', '/us/v1/airspace/polygon-query', 'POST'] as const
}

export function usePostUsV1AirspacePolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AirspacePolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.airspace['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1AirspaceRouteQueryKey() {
  return ['us', '/us/v1/airspace/route-query', 'POST'] as const
}

export function usePostUsV1AirspaceRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1AirspaceRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.airspace['route-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1ObstaclesDistanceQueryKey() {
  return ['us', '/us/v1/obstacles/distance-query', 'POST'] as const
}

export function usePostUsV1ObstaclesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1ObstaclesDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.obstacles['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1ObstaclesPolygonQueryKey() {
  return ['us', '/us/v1/obstacles/polygon-query', 'POST'] as const
}

export function usePostUsV1ObstaclesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1ObstaclesPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.obstacles['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1ObstaclesRouteQueryKey() {
  return ['us', '/us/v1/obstacles/route-query', 'POST'] as const
}

export function usePostUsV1ObstaclesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1ObstaclesRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.obstacles['route-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1RestrictionsDistanceQueryKey() {
  return ['us', '/us/v1/restrictions/distance-query', 'POST'] as const
}

export function usePostUsV1RestrictionsDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1RestrictionsDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.restrictions['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1RestrictionsPolygonQueryKey() {
  return ['us', '/us/v1/restrictions/polygon-query', 'POST'] as const
}

export function usePostUsV1RestrictionsPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1RestrictionsPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.restrictions['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1RestrictionsRouteQueryKey() {
  return ['us', '/us/v1/restrictions/route-query', 'POST'] as const
}

export function usePostUsV1RestrictionsRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1RestrictionsRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.restrictions['route-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1SsaDistanceQueryKey() {
  return ['us', '/us/v1/ssa/distance-query', 'POST'] as const
}

export function usePostUsV1SsaDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1SsaDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.ssa['distance-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1SsaPolygonQueryKey() {
  return ['us', '/us/v1/ssa/polygon-query', 'POST'] as const
}

export function usePostUsV1SsaPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1SsaPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.ssa['polygon-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1SsaRouteQueryKey() {
  return ['us', '/us/v1/ssa/route-query', 'POST'] as const
}

export function usePostUsV1SsaRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1SsaRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.ssa['route-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1UoaDistanceQueryKey() {
  return ['us', '/us/v1/uoa/distance-query', 'POST'] as const
}

export function usePostUsV1UoaDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1UoaDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.uoa['distance-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1UoaPolygonQueryKey() {
  return ['us', '/us/v1/uoa/polygon-query', 'POST'] as const
}

export function usePostUsV1UoaPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1UoaPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.uoa['polygon-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1UoaRouteQueryKey() {
  return ['us', '/us/v1/uoa/route-query', 'POST'] as const
}

export function usePostUsV1UoaRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1UoaRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.uoa['route-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1VenuesDistanceQueryKey() {
  return ['us', '/us/v1/venues/distance-query', 'POST'] as const
}

export function usePostUsV1VenuesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1VenuesDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.venues['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1VenuesPolygonQueryKey() {
  return ['us', '/us/v1/venues/polygon-query', 'POST'] as const
}

export function usePostUsV1VenuesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1VenuesPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.venues['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1VenuesRouteQueryKey() {
  return ['us', '/us/v1/venues/route-query', 'POST'] as const
}

export function usePostUsV1VenuesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1VenuesRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1.venues['route-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1WxForecastDistanceQueryKey() {
  return ['us', '/us/v1/wx-forecast/distance-query', 'POST'] as const
}

export function usePostUsV1WxForecastDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1WxForecastDistanceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1['wx-forecast']['distance-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1WxForecastPolygonQueryKey() {
  return ['us', '/us/v1/wx-forecast/polygon-query', 'POST'] as const
}

export function usePostUsV1WxForecastPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1WxForecastPolygonQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1['wx-forecast']['polygon-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsV1WxForecastRouteQueryKey() {
  return ['us', '/us/v1/wx-forecast/route-query', 'POST'] as const
}

export function usePostUsV1WxForecastRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsV1WxForecastRouteQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[0]
        options?: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.us.v1['wx-forecast']['route-query'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
