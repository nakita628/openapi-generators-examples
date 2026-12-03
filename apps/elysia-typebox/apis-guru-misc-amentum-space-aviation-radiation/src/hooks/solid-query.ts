import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getCari7AmbientDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>['error'], null>,
>(options: Parameters<typeof client.cari7.ambient_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCari7AmbientDoseQueryKey>
  >({
    queryKey: getCari7AmbientDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cari7.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCari7AmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cari7.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCari7AmbientDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cari7.ambient_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCari7AmbientDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getCari7EffectiveDoseQueryKey(
  options: Parameters<typeof client.cari7.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cari7', '/cari7/effective_dose', keyArgs] as const
}

export function getCari7EffectiveDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.effective_dose.get>>['error'], null>,
>(options: Parameters<typeof client.cari7.effective_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cari7.effective_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCari7EffectiveDoseQueryKey>
  >({
    queryKey: getCari7EffectiveDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cari7.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCari7EffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cari7.effective_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.cari7.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCari7EffectiveDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.cari7.effective_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCari7EffectiveDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getParmaAmbientDoseQueryKey(
  options: Parameters<typeof client.parma.ambient_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/ambient_dose', keyArgs] as const
}

export function getParmaAmbientDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.ambient_dose.get>>['error'], null>,
>(options: Parameters<typeof client.parma.ambient_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.parma.ambient_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getParmaAmbientDoseQueryKey>
  >({
    queryKey: getParmaAmbientDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parma.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createParmaAmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.ambient_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getParmaAmbientDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.ambient_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getParmaAmbientDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getParmaDifferentialIntensityQueryKey(
  options: Parameters<typeof client.parma.differential_intensity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/differential_intensity', keyArgs] as const
}

export function getParmaDifferentialIntensityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.parma.differential_intensity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getParmaDifferentialIntensityQueryKey>
  >({
    queryKey: getParmaDifferentialIntensityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parma.differential_intensity.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createParmaDifferentialIntensity<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.parma.differential_intensity.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.differential_intensity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getParmaDifferentialIntensityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.differential_intensity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getParmaDifferentialIntensityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getParmaEffectiveDoseQueryKey(
  options: Parameters<typeof client.parma.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['parma', '/parma/effective_dose', keyArgs] as const
}

export function getParmaEffectiveDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.effective_dose.get>>['error'], null>,
>(options: Parameters<typeof client.parma.effective_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.parma.effective_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getParmaEffectiveDoseQueryKey>
  >({
    queryKey: getParmaEffectiveDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parma.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createParmaEffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parma.effective_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.parma.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getParmaEffectiveDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.parma.effective_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getParmaEffectiveDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRouteAmbientDoseQueryKey(
  options: Parameters<typeof client.route.ambient_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route/ambient_dose', keyArgs] as const
}

export function getRouteAmbientDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.ambient_dose.get>>['error'], null>,
>(options: Parameters<typeof client.route.ambient_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.ambient_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteAmbientDoseQueryKey>
  >({
    queryKey: getRouteAmbientDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.ambient_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRouteAmbientDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.ambient_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.route.ambient_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRouteAmbientDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.ambient_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRouteAmbientDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRouteEffectiveDoseQueryKey(
  options: Parameters<typeof client.route.effective_dose.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route/effective_dose', keyArgs] as const
}

export function getRouteEffectiveDoseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.effective_dose.get>>['error'], null>,
>(options: Parameters<typeof client.route.effective_dose.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.effective_dose.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteEffectiveDoseQueryKey>
  >({
    queryKey: getRouteEffectiveDoseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.effective_dose.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRouteEffectiveDose<
  TData = Extract<
    Awaited<ReturnType<typeof client.route.effective_dose.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.effective_dose.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.route.effective_dose.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRouteEffectiveDoseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.route.effective_dose.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRouteEffectiveDoseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
