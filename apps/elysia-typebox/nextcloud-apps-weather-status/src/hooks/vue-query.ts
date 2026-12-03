import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1ModeMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/mode', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1ModeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWeatherStatusApiV1ModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.mode.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsWeatherStatusApiV1Mode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['mode']['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsWeatherStatusApiV1ModeMutationOptions<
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

export function getPutOcsV2PhpAppsWeatherStatusApiV1UsePersonalMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/use-personal', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1UsePersonalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWeatherStatusApiV1UsePersonalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1[
        'use-personal'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsWeatherStatusApiV1UsePersonal<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['use-personal']['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsWeatherStatusApiV1UsePersonalMutationOptions<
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

export function getOcsV2PhpAppsWeatherStatusApiV1LocationQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/location'] as const
}

export function getOcsV2PhpAppsWeatherStatusApiV1LocationQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsWeatherStatusApiV1LocationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.location.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsWeatherStatusApiV1Location<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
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
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsWeatherStatusApiV1LocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsWeatherStatusApiV1LocationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.location.get({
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

export function getPutOcsV2PhpAppsWeatherStatusApiV1LocationMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/location', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1LocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWeatherStatusApiV1LocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.location.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsWeatherStatusApiV1Location<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['location']['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsWeatherStatusApiV1LocationMutationOptions<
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

export function getOcsV2PhpAppsWeatherStatusApiV1ForecastQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/forecast'] as const
}

export function getOcsV2PhpAppsWeatherStatusApiV1ForecastQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsWeatherStatusApiV1ForecastQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.forecast.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsWeatherStatusApiV1Forecast<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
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
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsWeatherStatusApiV1ForecastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['forecast']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsWeatherStatusApiV1ForecastQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.forecast.get({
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

export function getOcsV2PhpAppsWeatherStatusApiV1FavoritesQueryKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/favorites'] as const
}

export function getOcsV2PhpAppsWeatherStatusApiV1FavoritesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpAppsWeatherStatusApiV1FavoritesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.favorites.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpAppsWeatherStatusApiV1Favorites<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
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
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpAppsWeatherStatusApiV1FavoritesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpAppsWeatherStatusApiV1FavoritesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.favorites.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1FavoritesMutationKey() {
  return ['ocs', '/ocs/v2.php/apps/weather_status/api/v1/favorites', 'PUT'] as const
}

export function getPutOcsV2PhpAppsWeatherStatusApiV1FavoritesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpAppsWeatherStatusApiV1FavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].apps.weather_status.api.v1.favorites.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpAppsWeatherStatusApiV1Favorites<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['weather_status']['api']['v1']['favorites']['put']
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
  const mutationDefaults = getPutOcsV2PhpAppsWeatherStatusApiV1FavoritesMutationOptions<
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
