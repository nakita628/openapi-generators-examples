import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCari7Key() {
  return ['cari7'] as const
}

export function getParmaKey() {
  return ['parma'] as const
}

export function getRouteKey() {
  return ['route'] as const
}

export function getCari7AmbientDoseQueryKey(
  options: Parameters<typeof client.cari7.ambient_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cari7', '/cari7/ambient_dose', keyArgs] as const
}

export function getCari7AmbientDoseQueryOptions(
  options: Parameters<typeof client.cari7.ambient_dose.get>[0],
) {
  return {
    queryKey: getCari7AmbientDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cari7.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCari7AmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCari7AmbientDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cari7.ambient_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCari7AmbientDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cari7.ambient_dose.get({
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

export function getCari7EffectiveDoseQueryKey(
  options: Parameters<typeof client.cari7.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cari7', '/cari7/effective_dose', keyArgs] as const
}

export function getCari7EffectiveDoseQueryOptions(
  options: Parameters<typeof client.cari7.effective_dose.get>[0],
) {
  return {
    queryKey: getCari7EffectiveDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cari7.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCari7EffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.effective_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCari7EffectiveDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cari7.effective_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCari7EffectiveDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cari7.effective_dose.get({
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

export function getParmaAmbientDoseQueryKey(
  options: Parameters<typeof client.parma.ambient_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/ambient_dose', keyArgs] as const
}

export function getParmaAmbientDoseQueryOptions(
  options: Parameters<typeof client.parma.ambient_dose.get>[0],
) {
  return {
    queryKey: getParmaAmbientDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parma.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParmaAmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.ambient_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getParmaAmbientDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.ambient_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParmaAmbientDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parma.ambient_dose.get({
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

export function getParmaDifferentialIntensityQueryKey(
  options: Parameters<typeof client.parma.differential_intensity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/differential_intensity', keyArgs] as const
}

export function getParmaDifferentialIntensityQueryOptions(
  options: Parameters<typeof client.parma.differential_intensity.get>[0],
) {
  return {
    queryKey: getParmaDifferentialIntensityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parma.differential_intensity.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParmaDifferentialIntensity<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getParmaDifferentialIntensityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.differential_intensity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParmaDifferentialIntensityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parma.differential_intensity.get({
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

export function getParmaEffectiveDoseQueryKey(
  options: Parameters<typeof client.parma.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/effective_dose', keyArgs] as const
}

export function getParmaEffectiveDoseQueryOptions(
  options: Parameters<typeof client.parma.effective_dose.get>[0],
) {
  return {
    queryKey: getParmaEffectiveDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.parma.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useParmaEffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.effective_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getParmaEffectiveDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.effective_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getParmaEffectiveDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.parma.effective_dose.get({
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

export function getRouteAmbientDoseQueryKey(
  options: Parameters<typeof client.route.ambient_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route/ambient_dose', keyArgs] as const
}

export function getRouteAmbientDoseQueryOptions(
  options: Parameters<typeof client.route.ambient_dose.get>[0],
) {
  return {
    queryKey: getRouteAmbientDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.route.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRouteAmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.ambient_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRouteAmbientDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.ambient_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRouteAmbientDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.route.ambient_dose.get({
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

export function getRouteEffectiveDoseQueryKey(
  options: Parameters<typeof client.route.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route/effective_dose', keyArgs] as const
}

export function getRouteEffectiveDoseQueryOptions(
  options: Parameters<typeof client.route.effective_dose.get>[0],
) {
  return {
    queryKey: getRouteEffectiveDoseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.route.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRouteEffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.effective_dose.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.route.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.route.effective_dose.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRouteEffectiveDoseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.effective_dose.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRouteEffectiveDoseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.route.effective_dose.get({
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
