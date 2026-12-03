import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getUsKey() {
  return ['us'] as const
}

export function getPostUsV1AerodromesDistanceQueryMutationKey() {
  return ['us', '/us/v1/aerodromes/distance-query', 'POST'] as const
}

export function getPostUsV1AerodromesDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AerodromesDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.aerodromes['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AerodromesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.aerodromes)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AerodromesDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1AerodromesPolygonQueryMutationKey() {
  return ['us', '/us/v1/aerodromes/polygon-query', 'POST'] as const
}

export function getPostUsV1AerodromesPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AerodromesPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.aerodromes['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AerodromesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.aerodromes)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AerodromesPolygonQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1AerodromesRouteQueryMutationKey() {
  return ['us', '/us/v1/aerodromes/route-query', 'POST'] as const
}

export function getPostUsV1AerodromesRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AerodromesRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.aerodromes['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AerodromesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.aerodromes)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.aerodromes)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AerodromesRouteQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1AirspaceDistanceQueryMutationKey() {
  return ['us', '/us/v1/airspace/distance-query', 'POST'] as const
}

export function getPostUsV1AirspaceDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AirspaceDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.airspace['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AirspaceDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.airspace)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AirspaceDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1AirspacePolygonQueryMutationKey() {
  return ['us', '/us/v1/airspace/polygon-query', 'POST'] as const
}

export function getPostUsV1AirspacePolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AirspacePolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.airspace['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AirspacePolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.airspace)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AirspacePolygonQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1AirspaceRouteQueryMutationKey() {
  return ['us', '/us/v1/airspace/route-query', 'POST'] as const
}

export function getPostUsV1AirspaceRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1AirspaceRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.airspace['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1AirspaceRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.airspace)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.airspace)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1AirspaceRouteQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1ObstaclesDistanceQueryMutationKey() {
  return ['us', '/us/v1/obstacles/distance-query', 'POST'] as const
}

export function getPostUsV1ObstaclesDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1ObstaclesDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.obstacles['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1ObstaclesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.obstacles)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1ObstaclesDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1ObstaclesPolygonQueryMutationKey() {
  return ['us', '/us/v1/obstacles/polygon-query', 'POST'] as const
}

export function getPostUsV1ObstaclesPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1ObstaclesPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.obstacles['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1ObstaclesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.obstacles)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1ObstaclesPolygonQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1ObstaclesRouteQueryMutationKey() {
  return ['us', '/us/v1/obstacles/route-query', 'POST'] as const
}

export function getPostUsV1ObstaclesRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1ObstaclesRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.obstacles['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1ObstaclesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.obstacles)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.obstacles)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1ObstaclesRouteQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1RestrictionsDistanceQueryMutationKey() {
  return ['us', '/us/v1/restrictions/distance-query', 'POST'] as const
}

export function getPostUsV1RestrictionsDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1RestrictionsDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.restrictions['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1RestrictionsDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.restrictions)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1RestrictionsDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1RestrictionsPolygonQueryMutationKey() {
  return ['us', '/us/v1/restrictions/polygon-query', 'POST'] as const
}

export function getPostUsV1RestrictionsPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1RestrictionsPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.restrictions['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1RestrictionsPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.restrictions)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1RestrictionsPolygonQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1RestrictionsRouteQueryMutationKey() {
  return ['us', '/us/v1/restrictions/route-query', 'POST'] as const
}

export function getPostUsV1RestrictionsRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1RestrictionsRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.restrictions['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1RestrictionsRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.restrictions)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.restrictions)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1RestrictionsRouteQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1SsaDistanceQueryMutationKey() {
  return ['us', '/us/v1/ssa/distance-query', 'POST'] as const
}

export function getPostUsV1SsaDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1SsaDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.ssa['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1SsaDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.ssa)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1SsaDistanceQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1SsaPolygonQueryMutationKey() {
  return ['us', '/us/v1/ssa/polygon-query', 'POST'] as const
}

export function getPostUsV1SsaPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1SsaPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.ssa['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1SsaPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.ssa)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1SsaPolygonQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1SsaRouteQueryMutationKey() {
  return ['us', '/us/v1/ssa/route-query', 'POST'] as const
}

export function getPostUsV1SsaRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1SsaRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.ssa['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1SsaRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.ssa)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.ssa)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1SsaRouteQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1UoaDistanceQueryMutationKey() {
  return ['us', '/us/v1/uoa/distance-query', 'POST'] as const
}

export function getPostUsV1UoaDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1UoaDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.uoa['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1UoaDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.uoa)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1UoaDistanceQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1UoaPolygonQueryMutationKey() {
  return ['us', '/us/v1/uoa/polygon-query', 'POST'] as const
}

export function getPostUsV1UoaPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1UoaPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.uoa['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1UoaPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.uoa)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1UoaPolygonQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1UoaRouteQueryMutationKey() {
  return ['us', '/us/v1/uoa/route-query', 'POST'] as const
}

export function getPostUsV1UoaRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1UoaRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.uoa['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1UoaRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.uoa)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.uoa)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1UoaRouteQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1VenuesDistanceQueryMutationKey() {
  return ['us', '/us/v1/venues/distance-query', 'POST'] as const
}

export function getPostUsV1VenuesDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1VenuesDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.venues['distance-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1VenuesDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.venues)['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1VenuesDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1VenuesPolygonQueryMutationKey() {
  return ['us', '/us/v1/venues/polygon-query', 'POST'] as const
}

export function getPostUsV1VenuesPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1VenuesPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.venues['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1VenuesPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.venues)['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1VenuesPolygonQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1VenuesRouteQueryMutationKey() {
  return ['us', '/us/v1/venues/route-query', 'POST'] as const
}

export function getPostUsV1VenuesRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1VenuesRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1.venues['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1VenuesRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1.venues)['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1.venues)['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1VenuesRouteQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1WxForecastDistanceQueryMutationKey() {
  return ['us', '/us/v1/wx-forecast/distance-query', 'POST'] as const
}

export function getPostUsV1WxForecastDistanceQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1WxForecastDistanceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1['wx-forecast']['distance-query'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1WxForecastDistanceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['distance-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1WxForecastDistanceQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1WxForecastPolygonQueryMutationKey() {
  return ['us', '/us/v1/wx-forecast/polygon-query', 'POST'] as const
}

export function getPostUsV1WxForecastPolygonQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1WxForecastPolygonQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1['wx-forecast']['polygon-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1WxForecastPolygonQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['polygon-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1WxForecastPolygonQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsV1WxForecastRouteQueryMutationKey() {
  return ['us', '/us/v1/wx-forecast/route-query', 'POST'] as const
}

export function getPostUsV1WxForecastRouteQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[0]
      options?: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsV1WxForecastRouteQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.us.v1['wx-forecast']['route-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsV1WxForecastRouteQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.us.v1)['wx-forecast']['route-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[0]
            options?: Parameters<(typeof client.us.v1)['wx-forecast']['route-query']['post']>[1]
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
    const mutationDefaults = getPostUsV1WxForecastRouteQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
