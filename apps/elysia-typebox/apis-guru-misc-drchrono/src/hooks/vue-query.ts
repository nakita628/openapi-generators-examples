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

export function getApiAllergiesQueryKey(options?: Parameters<typeof client.api.allergies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/allergies', keyArgs] as const
}

export function getApiAllergiesQueryOptions(
  options?: Parameters<typeof client.api.allergies.get>[0],
) {
  return {
    queryKey: getApiAllergiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.allergies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAllergies<
  TData = Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAllergiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.allergies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAllergiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.allergies.get({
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

export function getPostApiAllergiesMutationKey() {
  return ['api', '/api/allergies', 'POST'] as const
}

export function getPostApiAllergiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.allergies.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.allergies.post>[0]
      options?: Parameters<typeof client.api.allergies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAllergiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.allergies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAllergies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.allergies.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.allergies.post>[0]
            options?: Parameters<typeof client.api.allergies.post>[1]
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
  const mutationDefaults = getPostApiAllergiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAllergiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>,
  options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/allergies/{id}', toValue(params), keyArgs] as const
}

export function getApiAllergiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>,
  options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAllergiesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .allergies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAllergiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAllergiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAllergiesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .allergies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAllergiesIdMutationKey() {
  return ['api', '/api/allergies/{id}', 'PUT'] as const
}

export function getPutApiAllergiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.allergies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.allergies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.allergies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAllergiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.allergies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAllergiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.allergies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.allergies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.allergies>['put']>[1]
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
  const mutationDefaults = getPutApiAllergiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiAllergiesIdMutationKey() {
  return ['api', '/api/allergies/{id}', 'PATCH'] as const
}

export function getPatchApiAllergiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.allergies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.allergies>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.allergies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAllergiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.allergies(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAllergiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.allergies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.allergies>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.allergies>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.allergies>['patch']>[1]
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
  const mutationDefaults = getPatchApiAllergiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAmendmentsQueryKey(
  options?: Parameters<typeof client.api.amendments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/amendments', keyArgs] as const
}

export function getApiAmendmentsQueryOptions(
  options?: Parameters<typeof client.api.amendments.get>[0],
) {
  return {
    queryKey: getApiAmendmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.amendments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAmendments<
  TData = Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAmendmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.amendments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAmendmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.amendments.get({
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

export function getPostApiAmendmentsMutationKey() {
  return ['api', '/api/amendments', 'POST'] as const
}

export function getPostApiAmendmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.amendments.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.amendments.post>[0]
      options?: Parameters<typeof client.api.amendments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAmendmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.amendments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAmendments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.amendments.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.amendments.post>[0]
            options?: Parameters<typeof client.api.amendments.post>[1]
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
  const mutationDefaults = getPostApiAmendmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAmendmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/amendments/{id}', toValue(params), keyArgs] as const
}

export function getApiAmendmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAmendmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .amendments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAmendmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAmendmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAmendmentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .amendments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAmendmentsIdMutationKey() {
  return ['api', '/api/amendments/{id}', 'PUT'] as const
}

export function getPutApiAmendmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.amendments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.amendments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.amendments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAmendmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.amendments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.amendments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.amendments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.amendments>['put']>[1]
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
  const mutationDefaults = getPutApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAmendmentsIdMutationKey() {
  return ['api', '/api/amendments/{id}', 'DELETE'] as const
}

export function getDeleteApiAmendmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.amendments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.amendments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.amendments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAmendmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.amendments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.amendments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.amendments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.amendments>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiAmendmentsIdMutationKey() {
  return ['api', '/api/amendments/{id}', 'PATCH'] as const
}

export function getPatchApiAmendmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.amendments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.amendments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.amendments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAmendmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.amendments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.amendments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.amendments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.amendments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.amendments>['patch']>[1]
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
  const mutationDefaults = getPatchApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppointmentProfilesQueryKey(
  options?: Parameters<typeof client.api.appointment_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_profiles', keyArgs] as const
}

export function getApiAppointmentProfilesQueryOptions(
  options?: Parameters<typeof client.api.appointment_profiles.get>[0],
) {
  return {
    queryKey: getApiAppointmentProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.appointment_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointmentProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppointmentProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointment_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppointmentProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.appointment_profiles.get({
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

export function getPostApiAppointmentProfilesMutationKey() {
  return ['api', '/api/appointment_profiles', 'POST'] as const
}

export function getPostApiAppointmentProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.appointment_profiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.appointment_profiles.post>[0]
      options?: Parameters<typeof client.api.appointment_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppointmentProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointment_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppointmentProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.appointment_profiles.post>[0]
            options?: Parameters<typeof client.api.appointment_profiles.post>[1]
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
  const mutationDefaults = getPostApiAppointmentProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppointmentProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_profiles/{id}', toValue(params), keyArgs] as const
}

export function getApiAppointmentProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAppointmentProfilesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .appointment_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointmentProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppointmentProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAppointmentProfilesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .appointment_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAppointmentProfilesIdMutationKey() {
  return ['api', '/api/appointment_profiles/{id}', 'PUT'] as const
}

export function getPutApiAppointmentProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAppointmentProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_profiles(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['put']>[1]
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
  const mutationDefaults = getPutApiAppointmentProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiAppointmentProfilesIdMutationKey() {
  return ['api', '/api/appointment_profiles/{id}', 'DELETE'] as const
}

export function getDeleteApiAppointmentProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAppointmentProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAppointmentProfilesIdMutationOptions<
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

export function getPatchApiAppointmentProfilesIdMutationKey() {
  return ['api', '/api/appointment_profiles/{id}', 'PATCH'] as const
}

export function getPatchApiAppointmentProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAppointmentProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_profiles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['patch']>[1]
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
  const mutationDefaults = getPatchApiAppointmentProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiAppointmentTemplatesQueryKey(
  options?: Parameters<typeof client.api.appointment_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_templates', keyArgs] as const
}

export function getApiAppointmentTemplatesQueryOptions(
  options?: Parameters<typeof client.api.appointment_templates.get>[0],
) {
  return {
    queryKey: getApiAppointmentTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.appointment_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointmentTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppointmentTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointment_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppointmentTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.appointment_templates.get({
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

export function getPostApiAppointmentTemplatesMutationKey() {
  return ['api', '/api/appointment_templates', 'POST'] as const
}

export function getPostApiAppointmentTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.appointment_templates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.appointment_templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.appointment_templates.post>[0]
      options?: Parameters<typeof client.api.appointment_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppointmentTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointment_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppointmentTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.appointment_templates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.appointment_templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.appointment_templates.post>[0]
            options?: Parameters<typeof client.api.appointment_templates.post>[1]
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
  const mutationDefaults = getPostApiAppointmentTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppointmentTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_templates/{id}', toValue(params), keyArgs] as const
}

export function getApiAppointmentTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAppointmentTemplatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .appointment_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointmentTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppointmentTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAppointmentTemplatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .appointment_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAppointmentTemplatesIdMutationKey() {
  return ['api', '/api/appointment_templates/{id}', 'PUT'] as const
}

export function getPutApiAppointmentTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAppointmentTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_templates(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_templates>['put']>[1]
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
  const mutationDefaults = getPutApiAppointmentTemplatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiAppointmentTemplatesIdMutationKey() {
  return ['api', '/api/appointment_templates/{id}', 'DELETE'] as const
}

export function getDeleteApiAppointmentTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAppointmentTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_templates(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_templates>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAppointmentTemplatesIdMutationOptions<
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

export function getPatchApiAppointmentTemplatesIdMutationKey() {
  return ['api', '/api/appointment_templates/{id}', 'PATCH'] as const
}

export function getPatchApiAppointmentTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointment_templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointment_templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAppointmentTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .appointment_templates(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointment_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointment_templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointment_templates>['patch']>[1]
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
  const mutationDefaults = getPatchApiAppointmentTemplatesIdMutationOptions<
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

export function getApiAppointmentsQueryKey(
  options?: Parameters<typeof client.api.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointments', keyArgs] as const
}

export function getApiAppointmentsQueryOptions(
  options?: Parameters<typeof client.api.appointments.get>[0],
) {
  return {
    queryKey: getApiAppointmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.appointments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointments<
  TData = Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAppointmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAppointmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.appointments.get({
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

export function getPostApiAppointmentsMutationKey() {
  return ['api', '/api/appointments', 'POST'] as const
}

export function getPostApiAppointmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.appointments.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.appointments.post>[0]
      options?: Parameters<typeof client.api.appointments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppointmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppointments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.appointments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.appointments.post>[0]
            options?: Parameters<typeof client.api.appointments.post>[1]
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
  const mutationDefaults = getPostApiAppointmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAppointmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointments/{id}', toValue(params), keyArgs] as const
}

export function getApiAppointmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAppointmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .appointments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAppointmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAppointmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAppointmentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .appointments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAppointmentsIdMutationKey() {
  return ['api', '/api/appointments/{id}', 'PUT'] as const
}

export function getPutApiAppointmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAppointmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointments>['put']>[1]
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
  const mutationDefaults = getPutApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAppointmentsIdMutationKey() {
  return ['api', '/api/appointments/{id}', 'DELETE'] as const
}

export function getDeleteApiAppointmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAppointmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointments>['delete']>[1]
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
  const mutationDefaults = getDeleteApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiAppointmentsIdMutationKey() {
  return ['api', '/api/appointments/{id}', 'PATCH'] as const
}

export function getPatchApiAppointmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.appointments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.appointments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiAppointmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.appointments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.appointments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.appointments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.appointments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.appointments>['patch']>[1]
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
  const mutationDefaults = getPatchApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiBillingProfilesQueryKey(
  options?: Parameters<typeof client.api.billing_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/billing_profiles', keyArgs] as const
}

export function getApiBillingProfilesQueryOptions(
  options?: Parameters<typeof client.api.billing_profiles.get>[0],
) {
  return {
    queryKey: getApiBillingProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.billing_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBillingProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBillingProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBillingProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.billing_profiles.get({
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

export function getApiBillingProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.billing_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/billing_profiles/{id}', toValue(params), keyArgs] as const
}

export function getApiBillingProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.billing_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiBillingProfilesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .billing_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiBillingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.billing_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBillingProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiBillingProfilesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .billing_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCarePlansQueryKey(options?: Parameters<typeof client.api.care_plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_plans', keyArgs] as const
}

export function getApiCarePlansQueryOptions(
  options?: Parameters<typeof client.api.care_plans.get>[0],
) {
  return {
    queryKey: getApiCarePlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.care_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCarePlans<
  TData = Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCarePlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.care_plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCarePlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.care_plans.get({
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

export function getApiCarePlansIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_plans/{id}', toValue(params), keyArgs] as const
}

export function getApiCarePlansIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCarePlansIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .care_plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCarePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCarePlansIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCarePlansIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .care_plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCareTeamMembersQueryKey(
  options?: Parameters<typeof client.api.care_team_members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_team_members', keyArgs] as const
}

export function getApiCareTeamMembersQueryOptions(
  options?: Parameters<typeof client.api.care_team_members.get>[0],
) {
  return {
    queryKey: getApiCareTeamMembersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.care_team_members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCareTeamMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.care_team_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_team_members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.care_team_members.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.care_team_members.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCareTeamMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.care_team_members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCareTeamMembersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.care_team_members.get({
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

export function getApiCareTeamMembersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_team_members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_team_members/{id}', toValue(params), keyArgs] as const
}

export function getApiCareTeamMembersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_team_members>[0]>,
  options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCareTeamMembersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .care_team_members(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCareTeamMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.care_team_members>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCareTeamMembersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCareTeamMembersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .care_team_members(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClaimBillingNotesQueryKey(
  options?: Parameters<typeof client.api.claim_billing_notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/claim_billing_notes', keyArgs] as const
}

export function getApiClaimBillingNotesQueryOptions(
  options?: Parameters<typeof client.api.claim_billing_notes.get>[0],
) {
  return {
    queryKey: getApiClaimBillingNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.claim_billing_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClaimBillingNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClaimBillingNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.claim_billing_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClaimBillingNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.claim_billing_notes.get({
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

export function getPostApiClaimBillingNotesMutationKey() {
  return ['api', '/api/claim_billing_notes', 'POST'] as const
}

export function getPostApiClaimBillingNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.claim_billing_notes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.claim_billing_notes.post>[0]
      options?: Parameters<typeof client.api.claim_billing_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClaimBillingNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.claim_billing_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClaimBillingNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.claim_billing_notes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.claim_billing_notes.post>[0]
            options?: Parameters<typeof client.api.claim_billing_notes.post>[1]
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
  const mutationDefaults = getPostApiClaimBillingNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiClaimBillingNotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.claim_billing_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/claim_billing_notes/{id}', toValue(params), keyArgs] as const
}

export function getApiClaimBillingNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.claim_billing_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClaimBillingNotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .claim_billing_notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiClaimBillingNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.claim_billing_notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClaimBillingNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClaimBillingNotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .claim_billing_notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClinicalNoteFieldTypesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_field_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_types', keyArgs] as const
}

export function getApiClinicalNoteFieldTypesQueryOptions(
  options?: Parameters<typeof client.api.clinical_note_field_types.get>[0],
) {
  return {
    queryKey: getApiClinicalNoteFieldTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.clinical_note_field_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteFieldTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteFieldTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_field_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClinicalNoteFieldTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.clinical_note_field_types.get({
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

export function getApiClinicalNoteFieldTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_types>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_types/{id}', toValue(params), keyArgs] as const
}

export function getApiClinicalNoteFieldTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_types>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClinicalNoteFieldTypesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .clinical_note_field_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteFieldTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteFieldTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClinicalNoteFieldTypesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .clinical_note_field_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClinicalNoteFieldValuesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_field_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_values', keyArgs] as const
}

export function getApiClinicalNoteFieldValuesQueryOptions(
  options?: Parameters<typeof client.api.clinical_note_field_values.get>[0],
) {
  return {
    queryKey: getApiClinicalNoteFieldValuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.clinical_note_field_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteFieldValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteFieldValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_field_values.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClinicalNoteFieldValuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.clinical_note_field_values.get({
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

export function getPostApiClinicalNoteFieldValuesMutationKey() {
  return ['api', '/api/clinical_note_field_values', 'POST'] as const
}

export function getPostApiClinicalNoteFieldValuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.clinical_note_field_values.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.clinical_note_field_values.post>[0]
      options?: Parameters<typeof client.api.clinical_note_field_values.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiClinicalNoteFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.clinical_note_field_values.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiClinicalNoteFieldValues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_field_values.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.clinical_note_field_values.post>[0]
            options?: Parameters<typeof client.api.clinical_note_field_values.post>[1]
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
  const mutationDefaults = getPostApiClinicalNoteFieldValuesMutationOptions<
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

export function getApiClinicalNoteFieldValuesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_values/{id}', toValue(params), keyArgs] as const
}

export function getApiClinicalNoteFieldValuesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClinicalNoteFieldValuesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .clinical_note_field_values(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteFieldValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteFieldValuesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClinicalNoteFieldValuesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .clinical_note_field_values(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiClinicalNoteFieldValuesIdMutationKey() {
  return ['api', '/api/clinical_note_field_values/{id}', 'PUT'] as const
}

export function getPutApiClinicalNoteFieldValuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiClinicalNoteFieldValuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .clinical_note_field_values(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiClinicalNoteFieldValuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['put']>[1]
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
  const mutationDefaults = getPutApiClinicalNoteFieldValuesIdMutationOptions<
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

export function getPatchApiClinicalNoteFieldValuesIdMutationKey() {
  return ['api', '/api/clinical_note_field_values/{id}', 'PATCH'] as const
}

export function getPatchApiClinicalNoteFieldValuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiClinicalNoteFieldValuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .clinical_note_field_values(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiClinicalNoteFieldValuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_field_values>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.clinical_note_field_values>['patch']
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
  const mutationDefaults = getPatchApiClinicalNoteFieldValuesIdMutationOptions<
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

export function getApiClinicalNoteTemplatesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_templates', keyArgs] as const
}

export function getApiClinicalNoteTemplatesQueryOptions(
  options?: Parameters<typeof client.api.clinical_note_templates.get>[0],
) {
  return {
    queryKey: getApiClinicalNoteTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.clinical_note_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClinicalNoteTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.clinical_note_templates.get({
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

export function getApiClinicalNoteTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_templates/{id}', toValue(params), keyArgs] as const
}

export function getApiClinicalNoteTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClinicalNoteTemplatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .clinical_note_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNoteTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_note_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNoteTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClinicalNoteTemplatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .clinical_note_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiClinicalNotesQueryKey(
  options?: Parameters<typeof client.api.clinical_notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_notes', keyArgs] as const
}

export function getApiClinicalNotesQueryOptions(
  options?: Parameters<typeof client.api.clinical_notes.get>[0],
) {
  return {
    queryKey: getApiClinicalNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.clinical_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.clinical_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_notes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.clinical_notes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiClinicalNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.clinical_notes.get({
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

export function getApiClinicalNotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_notes/{id}', toValue(params), keyArgs] as const
}

export function getApiClinicalNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiClinicalNotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .clinical_notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiClinicalNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.clinical_notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiClinicalNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiClinicalNotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .clinical_notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCommLogsQueryKey(options?: Parameters<typeof client.api.comm_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comm_logs', keyArgs] as const
}

export function getApiCommLogsQueryOptions(
  options?: Parameters<typeof client.api.comm_logs.get>[0],
) {
  return {
    queryKey: getApiCommLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.comm_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCommLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiCommLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comm_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCommLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.comm_logs.get({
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

export function getPostApiCommLogsMutationKey() {
  return ['api', '/api/comm_logs', 'POST'] as const
}

export function getPostApiCommLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.comm_logs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.comm_logs.post>[0]
      options?: Parameters<typeof client.api.comm_logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCommLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comm_logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCommLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.comm_logs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.comm_logs.post>[0]
            options?: Parameters<typeof client.api.comm_logs.post>[1]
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
  const mutationDefaults = getPostApiCommLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCommLogsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comm_logs/{id}', toValue(params), keyArgs] as const
}

export function getApiCommLogsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCommLogsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .comm_logs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCommLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCommLogsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCommLogsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .comm_logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCommLogsIdMutationKey() {
  return ['api', '/api/comm_logs/{id}', 'PUT'] as const
}

export function getPutApiCommLogsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.comm_logs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.comm_logs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCommLogsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comm_logs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCommLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.comm_logs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.comm_logs>['put']>[1]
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
  const mutationDefaults = getPutApiCommLogsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiCommLogsIdMutationKey() {
  return ['api', '/api/comm_logs/{id}', 'PATCH'] as const
}

export function getPatchApiCommLogsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.comm_logs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.comm_logs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCommLogsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.comm_logs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCommLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.comm_logs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.comm_logs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.comm_logs>['patch']>[1]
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
  const mutationDefaults = getPatchApiCommLogsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsentFormsQueryKey(
  options?: Parameters<typeof client.api.consent_forms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent_forms', keyArgs] as const
}

export function getApiConsentFormsQueryOptions(
  options?: Parameters<typeof client.api.consent_forms.get>[0],
) {
  return {
    queryKey: getApiConsentFormsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.consent_forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiConsentForms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent_forms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.consent_forms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.consent_forms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConsentFormsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent_forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiConsentFormsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.consent_forms.get({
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

export function getPostApiConsentFormsMutationKey() {
  return ['api', '/api/consent_forms', 'POST'] as const
}

export function getPostApiConsentFormsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent_forms.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.consent_forms.post>[0]
      options?: Parameters<typeof client.api.consent_forms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentFormsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent_forms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsentForms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.consent_forms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.consent_forms.post>[0]
            options?: Parameters<typeof client.api.consent_forms.post>[1]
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
  const mutationDefaults = getPostApiConsentFormsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiConsentFormsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent_forms/{id}', toValue(params), keyArgs] as const
}

export function getApiConsentFormsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiConsentFormsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .consent_forms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiConsentFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiConsentFormsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiConsentFormsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .consent_forms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiConsentFormsIdMutationKey() {
  return ['api', '/api/consent_forms/{id}', 'PUT'] as const
}

export function getPutApiConsentFormsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.consent_forms>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent_forms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiConsentFormsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent_forms(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiConsentFormsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.consent_forms>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent_forms>['put']>[1]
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
  const mutationDefaults = getPutApiConsentFormsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiConsentFormsIdMutationKey() {
  return ['api', '/api/consent_forms/{id}', 'PATCH'] as const
}

export function getPatchApiConsentFormsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.consent_forms>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.consent_forms>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiConsentFormsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.consent_forms(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiConsentFormsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.consent_forms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.consent_forms>['patch']>[1]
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
  const mutationDefaults = getPatchApiConsentFormsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiConsentFormsIdApplyToAppointmentMutationKey() {
  return ['api', '/api/consent_forms/{id}/apply_to_appointment', 'POST'] as const
}

export function getPostApiConsentFormsIdApplyToAppointmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentFormsIdApplyToAppointmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .consent_forms(toValue(params))
        .apply_to_appointment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsentFormsIdApplyToAppointment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']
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
  const mutationDefaults = getPostApiConsentFormsIdApplyToAppointmentMutationOptions<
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

export function getPostApiConsentFormsIdUnapplyFromAppointmentMutationKey() {
  return ['api', '/api/consent_forms/{id}/unapply_from_appointment', 'POST'] as const
}

export function getPostApiConsentFormsIdUnapplyFromAppointmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiConsentFormsIdUnapplyFromAppointmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .consent_forms(toValue(params))
        .unapply_from_appointment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiConsentFormsIdUnapplyFromAppointment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.consent_forms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']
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
  const mutationDefaults = getPostApiConsentFormsIdUnapplyFromAppointmentMutationOptions<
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

export function getApiCustomAppointmentFieldsQueryKey(
  options?: Parameters<typeof client.api.custom_appointment_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_appointment_fields', keyArgs] as const
}

export function getApiCustomAppointmentFieldsQueryOptions(
  options?: Parameters<typeof client.api.custom_appointment_fields.get>[0],
) {
  return {
    queryKey: getApiCustomAppointmentFieldsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.custom_appointment_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomAppointmentFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomAppointmentFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_appointment_fields.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomAppointmentFieldsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.custom_appointment_fields.get({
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

export function getPostApiCustomAppointmentFieldsMutationKey() {
  return ['api', '/api/custom_appointment_fields', 'POST'] as const
}

export function getPostApiCustomAppointmentFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.custom_appointment_fields.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.custom_appointment_fields.post>[0]
      options?: Parameters<typeof client.api.custom_appointment_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCustomAppointmentFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.custom_appointment_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCustomAppointmentFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_appointment_fields.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.custom_appointment_fields.post>[0]
            options?: Parameters<typeof client.api.custom_appointment_fields.post>[1]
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
  const mutationDefaults = getPostApiCustomAppointmentFieldsMutationOptions<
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

export function getApiCustomAppointmentFieldsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_appointment_fields/{id}', toValue(params), keyArgs] as const
}

export function getApiCustomAppointmentFieldsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomAppointmentFieldsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .custom_appointment_fields(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomAppointmentFieldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomAppointmentFieldsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomAppointmentFieldsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .custom_appointment_fields(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCustomAppointmentFieldsIdMutationKey() {
  return ['api', '/api/custom_appointment_fields/{id}', 'PUT'] as const
}

export function getPutApiCustomAppointmentFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCustomAppointmentFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .custom_appointment_fields(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCustomAppointmentFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['put']>[1]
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
  const mutationDefaults = getPutApiCustomAppointmentFieldsIdMutationOptions<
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

export function getPatchApiCustomAppointmentFieldsIdMutationKey() {
  return ['api', '/api/custom_appointment_fields/{id}', 'PATCH'] as const
}

export function getPatchApiCustomAppointmentFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCustomAppointmentFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .custom_appointment_fields(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCustomAppointmentFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_appointment_fields>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.custom_appointment_fields>['patch']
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
  const mutationDefaults = getPatchApiCustomAppointmentFieldsIdMutationOptions<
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

export function getApiCustomDemographicsQueryKey(
  options?: Parameters<typeof client.api.custom_demographics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_demographics', keyArgs] as const
}

export function getApiCustomDemographicsQueryOptions(
  options?: Parameters<typeof client.api.custom_demographics.get>[0],
) {
  return {
    queryKey: getApiCustomDemographicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.custom_demographics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomDemographics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomDemographicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_demographics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomDemographicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.custom_demographics.get({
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

export function getPostApiCustomDemographicsMutationKey() {
  return ['api', '/api/custom_demographics', 'POST'] as const
}

export function getPostApiCustomDemographicsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.custom_demographics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.custom_demographics.post>[0]
      options?: Parameters<typeof client.api.custom_demographics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCustomDemographicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.custom_demographics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCustomDemographics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_demographics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.custom_demographics.post>[0]
            options?: Parameters<typeof client.api.custom_demographics.post>[1]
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
  const mutationDefaults = getPostApiCustomDemographicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiCustomDemographicsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_demographics/{id}', toValue(params), keyArgs] as const
}

export function getApiCustomDemographicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomDemographicsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .custom_demographics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomDemographicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomDemographicsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomDemographicsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .custom_demographics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiCustomDemographicsIdMutationKey() {
  return ['api', '/api/custom_demographics/{id}', 'PUT'] as const
}

export function getPutApiCustomDemographicsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.custom_demographics>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.custom_demographics>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCustomDemographicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .custom_demographics(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCustomDemographicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.custom_demographics>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.custom_demographics>['put']>[1]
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
  const mutationDefaults = getPutApiCustomDemographicsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiCustomDemographicsIdMutationKey() {
  return ['api', '/api/custom_demographics/{id}', 'PATCH'] as const
}

export function getPatchApiCustomDemographicsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.custom_demographics>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.custom_demographics>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiCustomDemographicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .custom_demographics(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiCustomDemographicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_demographics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.custom_demographics>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.custom_demographics>['patch']>[1]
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
  const mutationDefaults = getPatchApiCustomDemographicsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiCustomInsurancePlanNamesQueryKey(
  options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_insurance_plan_names', keyArgs] as const
}

export function getApiCustomInsurancePlanNamesQueryOptions(
  options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0],
) {
  return {
    queryKey: getApiCustomInsurancePlanNamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.custom_insurance_plan_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomInsurancePlanNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomInsurancePlanNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomInsurancePlanNamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.custom_insurance_plan_names.get({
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

export function getApiCustomInsurancePlanNamesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_insurance_plan_names>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_insurance_plan_names/{id}', toValue(params), keyArgs] as const
}

export function getApiCustomInsurancePlanNamesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_insurance_plan_names>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomInsurancePlanNamesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .custom_insurance_plan_names(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomInsurancePlanNamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_insurance_plan_names>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomInsurancePlanNamesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomInsurancePlanNamesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .custom_insurance_plan_names(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCustomVitalsQueryKey(
  options?: Parameters<typeof client.api.custom_vitals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_vitals', keyArgs] as const
}

export function getApiCustomVitalsQueryOptions(
  options?: Parameters<typeof client.api.custom_vitals.get>[0],
) {
  return {
    queryKey: getApiCustomVitalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.custom_vitals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomVitals<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_vitals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_vitals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.custom_vitals.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.custom_vitals.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomVitalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_vitals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCustomVitalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.custom_vitals.get({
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

export function getApiCustomVitalsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_vitals>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_vitals/{id}', toValue(params), keyArgs] as const
}

export function getApiCustomVitalsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_vitals>[0]>,
  options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCustomVitalsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .custom_vitals(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiCustomVitalsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.custom_vitals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCustomVitalsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiCustomVitalsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .custom_vitals(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDoctorsQueryKey(options?: Parameters<typeof client.api.doctors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/doctors', keyArgs] as const
}

export function getApiDoctorsQueryOptions(options?: Parameters<typeof client.api.doctors.get>[0]) {
  return {
    queryKey: getApiDoctorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.doctors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDoctors<
  TData = Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doctors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDoctorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.doctors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDoctorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.doctors.get({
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

export function getApiDoctorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.doctors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/doctors/{id}', toValue(params), keyArgs] as const
}

export function getApiDoctorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.doctors>[0]>,
  options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDoctorsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .doctors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDoctorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.doctors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDoctorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDoctorsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .doctors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDocumentsQueryKey(options?: Parameters<typeof client.api.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents', keyArgs] as const
}

export function getApiDocumentsQueryOptions(
  options?: Parameters<typeof client.api.documents.get>[0],
) {
  return {
    queryKey: getApiDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getApiDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.documents.get({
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

export function getPostApiDocumentsMutationKey() {
  return ['api', '/api/documents', 'POST'] as const
}

export function getPostApiDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.documents.post>[0]
      options?: Parameters<typeof client.api.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.documents.post>[0]
            options?: Parameters<typeof client.api.documents.post>[1]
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
  const mutationDefaults = getPostApiDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents/{id}', toValue(params), keyArgs] as const
}

export function getApiDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiDocumentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiDocumentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiDocumentsIdMutationKey() {
  return ['api', '/api/documents/{id}', 'PUT'] as const
}

export function getPutApiDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.documents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.documents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.documents(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.documents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.documents>['put']>[1]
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
  const mutationDefaults = getPutApiDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiDocumentsIdMutationKey() {
  return ['api', '/api/documents/{id}', 'DELETE'] as const
}

export function getDeleteApiDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.documents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.documents>['delete']>[1]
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
  const mutationDefaults = getDeleteApiDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiDocumentsIdMutationKey() {
  return ['api', '/api/documents/{id}', 'PATCH'] as const
}

export function getPatchApiDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.documents(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.documents>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.documents>['patch']>[1]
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
  const mutationDefaults = getPatchApiDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEligibilityChecksQueryKey(
  options?: Parameters<typeof client.api.eligibility_checks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eligibility_checks', keyArgs] as const
}

export function getApiEligibilityChecksQueryOptions(
  options?: Parameters<typeof client.api.eligibility_checks.get>[0],
) {
  return {
    queryKey: getApiEligibilityChecksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.eligibility_checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEligibilityChecks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eligibility_checks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEligibilityChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.eligibility_checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEligibilityChecksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.eligibility_checks.get({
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

export function getApiEligibilityChecksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eligibility_checks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eligibility_checks/{id}', toValue(params), keyArgs] as const
}

export function getApiEligibilityChecksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eligibility_checks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEligibilityChecksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .eligibility_checks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiEligibilityChecksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eligibility_checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEligibilityChecksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEligibilityChecksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .eligibility_checks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiEobsQueryKey(options?: Parameters<typeof client.api.eobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eobs', keyArgs] as const
}

export function getApiEobsQueryOptions(options?: Parameters<typeof client.api.eobs.get>[0]) {
  return {
    queryKey: getApiEobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.eobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiEobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.eobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.eobs.get({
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

export function getPostApiEobsMutationKey() {
  return ['api', '/api/eobs', 'POST'] as const
}

export function getPostApiEobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.eobs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.eobs.post>[0]
      options?: Parameters<typeof client.api.eobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiEobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.eobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiEobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.eobs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.eobs.post>[0]
            options?: Parameters<typeof client.api.eobs.post>[1]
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
  const mutationDefaults = getPostApiEobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiEobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eobs/{id}', toValue(params), keyArgs] as const
}

export function getApiEobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiEobsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .eobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiEobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.eobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiEobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiEobsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .eobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFeeSchedulesQueryKey(
  options?: Parameters<typeof client.api.fee_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fee_schedules', keyArgs] as const
}

export function getApiFeeSchedulesQueryOptions(
  options?: Parameters<typeof client.api.fee_schedules.get>[0],
) {
  return {
    queryKey: getApiFeeSchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.fee_schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFeeSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.fee_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fee_schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.fee_schedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.fee_schedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFeeSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.fee_schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFeeSchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.fee_schedules.get({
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

export function getApiFeeSchedulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fee_schedules>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fee_schedules/{id}', toValue(params), keyArgs] as const
}

export function getApiFeeSchedulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fee_schedules>[0]>,
  options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiFeeSchedulesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .fee_schedules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiFeeSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.fee_schedules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFeeSchedulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiFeeSchedulesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .fee_schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiImplantableDevicesQueryKey(
  options?: Parameters<typeof client.api.implantable_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/implantable_devices', keyArgs] as const
}

export function getApiImplantableDevicesQueryOptions(
  options?: Parameters<typeof client.api.implantable_devices.get>[0],
) {
  return {
    queryKey: getApiImplantableDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.implantable_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiImplantableDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.implantable_devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiImplantableDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.implantable_devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiImplantableDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.implantable_devices.get({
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

export function getApiImplantableDevicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.implantable_devices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/implantable_devices/{id}', toValue(params), keyArgs] as const
}

export function getApiImplantableDevicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.implantable_devices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiImplantableDevicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .implantable_devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiImplantableDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.implantable_devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiImplantableDevicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiImplantableDevicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .implantable_devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiInsurancesQueryKey(options: Parameters<typeof client.api.insurances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/insurances', keyArgs] as const
}

export function getApiInsurancesQueryOptions(
  options: Parameters<typeof client.api.insurances.get>[0],
) {
  return {
    queryKey: getApiInsurancesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.insurances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiInsurances<
  TData = Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.insurances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
          ReturnType<typeof getApiInsurancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.insurances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInsurancesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.insurances.get({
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

export function getApiInsurancesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.insurances>[0]>,
  options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/insurances/{id}', toValue(params), keyArgs] as const
}

export function getApiInsurancesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.insurances>[0]>,
  options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInsurancesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .insurances(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiInsurancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.insurances>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInsurancesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiInsurancesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .insurances(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiInventoryCategoriesQueryKey(
  options?: Parameters<typeof client.api.inventory_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_categories', keyArgs] as const
}

export function getApiInventoryCategoriesQueryOptions(
  options?: Parameters<typeof client.api.inventory_categories.get>[0],
) {
  return {
    queryKey: getApiInventoryCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.inventory_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiInventoryCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInventoryCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.inventory_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInventoryCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.inventory_categories.get({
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

export function getApiInventoryCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_categories/{id}', toValue(params), keyArgs] as const
}

export function getApiInventoryCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInventoryCategoriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .inventory_categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiInventoryCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInventoryCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiInventoryCategoriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .inventory_categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiInventoryVaccinesQueryKey(
  options?: Parameters<typeof client.api.inventory_vaccines.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_vaccines', keyArgs] as const
}

export function getApiInventoryVaccinesQueryOptions(
  options?: Parameters<typeof client.api.inventory_vaccines.get>[0],
) {
  return {
    queryKey: getApiInventoryVaccinesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.inventory_vaccines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiInventoryVaccines<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInventoryVaccinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.inventory_vaccines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiInventoryVaccinesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.inventory_vaccines.get({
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

export function getPostApiInventoryVaccinesMutationKey() {
  return ['api', '/api/inventory_vaccines', 'POST'] as const
}

export function getPostApiInventoryVaccinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.inventory_vaccines.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.inventory_vaccines.post>[0]
      options?: Parameters<typeof client.api.inventory_vaccines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInventoryVaccinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.inventory_vaccines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiInventoryVaccines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.inventory_vaccines.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.inventory_vaccines.post>[0]
            options?: Parameters<typeof client.api.inventory_vaccines.post>[1]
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
  const mutationDefaults = getPostApiInventoryVaccinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiInventoryVaccinesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_vaccines>[0]>,
  options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_vaccines/{id}', toValue(params), keyArgs] as const
}

export function getApiInventoryVaccinesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_vaccines>[0]>,
  options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiInventoryVaccinesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .inventory_vaccines(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiInventoryVaccinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.inventory_vaccines>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiInventoryVaccinesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiInventoryVaccinesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .inventory_vaccines(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLabDocumentsQueryKey(
  options?: Parameters<typeof client.api.lab_documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_documents', keyArgs] as const
}

export function getApiLabDocumentsQueryOptions(
  options?: Parameters<typeof client.api.lab_documents.get>[0],
) {
  return {
    queryKey: getApiLabDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lab_documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lab_documents.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.lab_documents.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lab_documents.get({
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

export function getPostApiLabDocumentsMutationKey() {
  return ['api', '/api/lab_documents', 'POST'] as const
}

export function getPostApiLabDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_documents.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.lab_documents.post>[0]
      options?: Parameters<typeof client.api.lab_documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLabDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLabDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lab_documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.lab_documents.post>[0]
            options?: Parameters<typeof client.api.lab_documents.post>[1]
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
  const mutationDefaults = getPostApiLabDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabDocumentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_documents/{id}', toValue(params), keyArgs] as const
}

export function getApiLabDocumentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabDocumentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .lab_documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabDocumentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabDocumentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .lab_documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiLabDocumentsIdMutationKey() {
  return ['api', '/api/lab_documents/{id}', 'PUT'] as const
}

export function getPutApiLabDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_documents>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_documents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLabDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_documents(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_documents>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_documents>['put']>[1]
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
  const mutationDefaults = getPutApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLabDocumentsIdMutationKey() {
  return ['api', '/api/lab_documents/{id}', 'DELETE'] as const
}

export function getDeleteApiLabDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_documents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_documents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_documents>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiLabDocumentsIdMutationKey() {
  return ['api', '/api/lab_documents/{id}', 'PATCH'] as const
}

export function getPatchApiLabDocumentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_documents>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_documents>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabDocumentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_documents(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_documents>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_documents>['patch']>[1]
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
  const mutationDefaults = getPatchApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabOrdersQueryKey(options?: Parameters<typeof client.api.lab_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders', keyArgs] as const
}

export function getApiLabOrdersQueryOptions(
  options?: Parameters<typeof client.api.lab_orders.get>[0],
) {
  return {
    queryKey: getApiLabOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lab_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLabOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lab_orders.get({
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

export function getPostApiLabOrdersMutationKey() {
  return ['api', '/api/lab_orders', 'POST'] as const
}

export function getPostApiLabOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_orders.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.lab_orders.post>[0]
      options?: Parameters<typeof client.api.lab_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLabOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLabOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_orders.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.lab_orders.post>[0]
            options?: Parameters<typeof client.api.lab_orders.post>[1]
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
  const mutationDefaults = getPostApiLabOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders/{id}', toValue(params), keyArgs] as const
}

export function getApiLabOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .lab_orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .lab_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiLabOrdersIdMutationKey() {
  return ['api', '/api/lab_orders/{id}', 'PUT'] as const
}

export function getPutApiLabOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_orders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_orders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLabOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_orders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_orders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_orders>['put']>[1]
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
  const mutationDefaults = getPutApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLabOrdersIdMutationKey() {
  return ['api', '/api/lab_orders/{id}', 'DELETE'] as const
}

export function getDeleteApiLabOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_orders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_orders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_orders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_orders>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLabOrdersIdMutationKey() {
  return ['api', '/api/lab_orders/{id}', 'PATCH'] as const
}

export function getPatchApiLabOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_orders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_orders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_orders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_orders>['patch']>[1]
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
  const mutationDefaults = getPatchApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabOrdersSummaryQueryKey(
  options?: Parameters<typeof client.api.lab_orders_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders_summary', keyArgs] as const
}

export function getApiLabOrdersSummaryQueryOptions(
  options?: Parameters<typeof client.api.lab_orders_summary.get>[0],
) {
  return {
    queryKey: getApiLabOrdersSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lab_orders_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabOrdersSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabOrdersSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_orders_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabOrdersSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lab_orders_summary.get({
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

export function getApiLabOrdersSummaryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders_summary>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders_summary/{id}', toValue(params), keyArgs] as const
}

export function getApiLabOrdersSummaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders_summary>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabOrdersSummaryIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .lab_orders_summary(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabOrdersSummaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_orders_summary>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabOrdersSummaryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabOrdersSummaryIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .lab_orders_summary(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiLabResultsQueryKey(
  options?: Parameters<typeof client.api.lab_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_results', keyArgs] as const
}

export function getApiLabResultsQueryOptions(
  options?: Parameters<typeof client.api.lab_results.get>[0],
) {
  return {
    queryKey: getApiLabResultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lab_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabResults<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLabResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabResultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lab_results.get({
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

export function getPostApiLabResultsMutationKey() {
  return ['api', '/api/lab_results', 'POST'] as const
}

export function getPostApiLabResultsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_results.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.lab_results.post>[0]
      options?: Parameters<typeof client.api.lab_results.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLabResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_results.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLabResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_results.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.lab_results.post>[0]
            options?: Parameters<typeof client.api.lab_results.post>[1]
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
  const mutationDefaults = getPostApiLabResultsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabResultsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_results/{id}', toValue(params), keyArgs] as const
}

export function getApiLabResultsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabResultsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .lab_results(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabResultsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabResultsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .lab_results(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiLabResultsIdMutationKey() {
  return ['api', '/api/lab_results/{id}', 'PUT'] as const
}

export function getPutApiLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_results>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_results>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_results(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_results>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_results>['put']>[1]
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
  const mutationDefaults = getPutApiLabResultsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLabResultsIdMutationKey() {
  return ['api', '/api/lab_results/{id}', 'DELETE'] as const
}

export function getDeleteApiLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_results>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_results>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_results(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_results>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_results>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLabResultsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLabResultsIdMutationKey() {
  return ['api', '/api/lab_results/{id}', 'PATCH'] as const
}

export function getPatchApiLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_results>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_results>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_results(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_results>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_results>['patch']>[1]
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
  const mutationDefaults = getPatchApiLabResultsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabTestsQueryKey(options?: Parameters<typeof client.api.lab_tests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_tests', keyArgs] as const
}

export function getApiLabTestsQueryOptions(
  options?: Parameters<typeof client.api.lab_tests.get>[0],
) {
  return {
    queryKey: getApiLabTestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lab_tests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabTests<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLabTestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_tests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLabTestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lab_tests.get({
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

export function getPostApiLabTestsMutationKey() {
  return ['api', '/api/lab_tests', 'POST'] as const
}

export function getPostApiLabTestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_tests.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.lab_tests.post>[0]
      options?: Parameters<typeof client.api.lab_tests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLabTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_tests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLabTests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.lab_tests.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.lab_tests.post>[0]
            options?: Parameters<typeof client.api.lab_tests.post>[1]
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
  const mutationDefaults = getPostApiLabTestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLabTestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_tests/{id}', toValue(params), keyArgs] as const
}

export function getApiLabTestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLabTestsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .lab_tests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLabTestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLabTestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLabTestsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .lab_tests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiLabTestsIdMutationKey() {
  return ['api', '/api/lab_tests/{id}', 'PUT'] as const
}

export function getPutApiLabTestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_tests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_tests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLabTestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_tests(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_tests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_tests>['put']>[1]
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
  const mutationDefaults = getPutApiLabTestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLabTestsIdMutationKey() {
  return ['api', '/api/lab_tests/{id}', 'DELETE'] as const
}

export function getDeleteApiLabTestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_tests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_tests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLabTestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_tests(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_tests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_tests>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLabTestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLabTestsIdMutationKey() {
  return ['api', '/api/lab_tests/{id}', 'PATCH'] as const
}

export function getPatchApiLabTestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.lab_tests>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.lab_tests>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLabTestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.lab_tests(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.lab_tests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.lab_tests>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.lab_tests>['patch']>[1]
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
  const mutationDefaults = getPatchApiLabTestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLineItemsQueryKey(options?: Parameters<typeof client.api.line_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/line_items', keyArgs] as const
}

export function getApiLineItemsQueryOptions(
  options?: Parameters<typeof client.api.line_items.get>[0],
) {
  return {
    queryKey: getApiLineItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.line_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLineItems<
  TData = Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLineItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.line_items.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLineItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.line_items.get({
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

export function getPostApiLineItemsMutationKey() {
  return ['api', '/api/line_items', 'POST'] as const
}

export function getPostApiLineItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.line_items.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.line_items.post>[0]
      options?: Parameters<typeof client.api.line_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.line_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLineItems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.line_items.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.line_items.post>[0]
            options?: Parameters<typeof client.api.line_items.post>[1]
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
  const mutationDefaults = getPostApiLineItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiLineItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/line_items/{id}', toValue(params), keyArgs] as const
}

export function getApiLineItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiLineItemsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .line_items(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiLineItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiLineItemsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .line_items(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiLineItemsIdMutationKey() {
  return ['api', '/api/line_items/{id}', 'PUT'] as const
}

export function getPutApiLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.line_items>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.line_items>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.line_items>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.line_items(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.line_items>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.line_items>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.line_items>['put']>[1]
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
  const mutationDefaults = getPutApiLineItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiLineItemsIdMutationKey() {
  return ['api', '/api/line_items/{id}', 'DELETE'] as const
}

export function getDeleteApiLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.line_items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.line_items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.line_items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.line_items(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.line_items>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.line_items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.line_items>['delete']>[1]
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
  const mutationDefaults = getDeleteApiLineItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiLineItemsIdMutationKey() {
  return ['api', '/api/line_items/{id}', 'PATCH'] as const
}

export function getPatchApiLineItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.line_items>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.line_items>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.line_items>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiLineItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.line_items(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.line_items>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.line_items>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.line_items>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.line_items>['patch']>[1]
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
  const mutationDefaults = getPatchApiLineItemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMedicationsQueryKey(
  options?: Parameters<typeof client.api.medications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/medications', keyArgs] as const
}

export function getApiMedicationsQueryOptions(
  options?: Parameters<typeof client.api.medications.get>[0],
) {
  return {
    queryKey: getApiMedicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.medications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMedications<
  TData = Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMedicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.medications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMedicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.medications.get({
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

export function getPostApiMedicationsMutationKey() {
  return ['api', '/api/medications', 'POST'] as const
}

export function getPostApiMedicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.medications.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.medications.post>[0]
      options?: Parameters<typeof client.api.medications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMedicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.medications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMedications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.medications.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.medications.post>[0]
            options?: Parameters<typeof client.api.medications.post>[1]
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
  const mutationDefaults = getPostApiMedicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMedicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/medications/{id}', toValue(params), keyArgs] as const
}

export function getApiMedicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMedicationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .medications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMedicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMedicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMedicationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .medications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiMedicationsIdMutationKey() {
  return ['api', '/api/medications/{id}', 'PUT'] as const
}

export function getPutApiMedicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.medications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.medications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.medications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMedicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.medications(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiMedicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.medications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.medications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.medications>['put']>[1]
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
  const mutationDefaults = getPutApiMedicationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiMedicationsIdMutationKey() {
  return ['api', '/api/medications/{id}', 'PATCH'] as const
}

export function getPatchApiMedicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.medications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.medications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.medications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMedicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.medications(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMedicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.medications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.medications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.medications>['patch']>[1]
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
  const mutationDefaults = getPatchApiMedicationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiMedicationsIdAppendToPharmacyNoteMutationKey() {
  return ['api', '/api/medications/{id}/append_to_pharmacy_note', 'PATCH'] as const
}

export function getPatchApiMedicationsIdAppendToPharmacyNoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMedicationsIdAppendToPharmacyNoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .medications(toValue(params))
        .append_to_pharmacy_note.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMedicationsIdAppendToPharmacyNote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.medications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']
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
  const mutationDefaults = getPatchApiMedicationsIdAppendToPharmacyNoteMutationOptions<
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

export function getApiMessagesQueryKey(options?: Parameters<typeof client.api.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/messages', keyArgs] as const
}

export function getApiMessagesQueryOptions(
  options?: Parameters<typeof client.api.messages.get>[0],
) {
  return {
    queryKey: getApiMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiMessages<
  TData = Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
          ReturnType<typeof getApiMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.messages.get({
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

export function getPostApiMessagesMutationKey() {
  return ['api', '/api/messages', 'POST'] as const
}

export function getPostApiMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.messages.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.messages.post>[0]
      options?: Parameters<typeof client.api.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.messages.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.messages.post>[0]
            options?: Parameters<typeof client.api.messages.post>[1]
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
  const mutationDefaults = getPostApiMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/messages/{id}', toValue(params), keyArgs] as const
}

export function getApiMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiMessagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiMessagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiMessagesIdMutationKey() {
  return ['api', '/api/messages/{id}', 'PUT'] as const
}

export function getPutApiMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.messages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.messages>['put']>[1]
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
  const mutationDefaults = getPutApiMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiMessagesIdMutationKey() {
  return ['api', '/api/messages/{id}', 'DELETE'] as const
}

export function getDeleteApiMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteApiMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiMessagesIdMutationKey() {
  return ['api', '/api/messages/{id}', 'PATCH'] as const
}

export function getPatchApiMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.messages(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.messages>['patch']>[1]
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
  const mutationDefaults = getPatchApiMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiOfficesQueryKey(options?: Parameters<typeof client.api.offices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/offices', keyArgs] as const
}

export function getApiOfficesQueryOptions(options?: Parameters<typeof client.api.offices.get>[0]) {
  return {
    queryKey: getApiOfficesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.offices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiOffices<
  TData = Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.offices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
          ReturnType<typeof getApiOfficesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.offices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiOfficesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.offices.get({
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

export function getApiOfficesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/offices/{id}', toValue(params), keyArgs] as const
}

export function getApiOfficesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiOfficesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .offices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiOfficesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiOfficesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiOfficesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .offices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiOfficesIdMutationKey() {
  return ['api', '/api/offices/{id}', 'PUT'] as const
}

export function getPutApiOfficesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.offices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.offices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.offices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiOfficesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.offices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiOfficesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.offices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.offices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.offices>['put']>[1]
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
  const mutationDefaults = getPutApiOfficesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiOfficesIdMutationKey() {
  return ['api', '/api/offices/{id}', 'PATCH'] as const
}

export function getPatchApiOfficesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.offices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.offices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.offices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiOfficesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.offices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiOfficesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.offices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.offices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.offices>['patch']>[1]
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
  const mutationDefaults = getPatchApiOfficesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiOfficesIdAddExamRoomMutationKey() {
  return ['api', '/api/offices/{id}/add_exam_room', 'POST'] as const
}

export function getPostApiOfficesIdAddExamRoomMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['add_exam_room']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.offices>['add_exam_room']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.offices>['add_exam_room']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.offices>['add_exam_room']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiOfficesIdAddExamRoomMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .offices(toValue(params))
        .add_exam_room.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiOfficesIdAddExamRoom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['add_exam_room']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.offices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.offices>['add_exam_room']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.offices>['add_exam_room']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.offices>['add_exam_room']['post']>[1]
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
  const mutationDefaults = getPostApiOfficesIdAddExamRoomMutationOptions<TError, TOnMutateResult>(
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

export function getApiPatientCommunicationsQueryKey(
  options?: Parameters<typeof client.api.patient_communications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_communications', keyArgs] as const
}

export function getApiPatientCommunicationsQueryOptions(
  options?: Parameters<typeof client.api.patient_communications.get>[0],
) {
  return {
    queryKey: getApiPatientCommunicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_communications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientCommunications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_communications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_communications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientCommunicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_communications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientCommunicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_communications.get({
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

export function getPostApiPatientCommunicationsMutationKey() {
  return ['api', '/api/patient_communications', 'POST'] as const
}

export function getPostApiPatientCommunicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_communications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_communications.post>[0]
      options?: Parameters<typeof client.api.patient_communications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientCommunicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_communications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientCommunications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_communications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_communications.post>[0]
            options?: Parameters<typeof client.api.patient_communications.post>[1]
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
  const mutationDefaults = getPostApiPatientCommunicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientCommunicationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_communications/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientCommunicationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientCommunicationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_communications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientCommunicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientCommunicationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientCommunicationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_communications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientCommunicationsIdMutationKey() {
  return ['api', '/api/patient_communications/{id}', 'PUT'] as const
}

export function getPutApiPatientCommunicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_communications>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_communications>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientCommunicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_communications(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientCommunicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_communications>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_communications>['put']>[1]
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
  const mutationDefaults = getPutApiPatientCommunicationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientCommunicationsIdMutationKey() {
  return ['api', '/api/patient_communications/{id}', 'PATCH'] as const
}

export function getPatchApiPatientCommunicationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_communications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_communications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientCommunicationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_communications(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientCommunicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_communications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_communications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_communications>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientCommunicationsIdMutationOptions<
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

export function getApiPatientFlagTypesQueryKey(
  options?: Parameters<typeof client.api.patient_flag_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_flag_types', keyArgs] as const
}

export function getApiPatientFlagTypesQueryOptions(
  options?: Parameters<typeof client.api.patient_flag_types.get>[0],
) {
  return {
    queryKey: getApiPatientFlagTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_flag_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientFlagTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientFlagTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_flag_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientFlagTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_flag_types.get({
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

export function getPostApiPatientFlagTypesMutationKey() {
  return ['api', '/api/patient_flag_types', 'POST'] as const
}

export function getPostApiPatientFlagTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_flag_types.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_flag_types.post>[0]
      options?: Parameters<typeof client.api.patient_flag_types.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientFlagTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_flag_types.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientFlagTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_flag_types.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_flag_types.post>[0]
            options?: Parameters<typeof client.api.patient_flag_types.post>[1]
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
  const mutationDefaults = getPostApiPatientFlagTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientFlagTypesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_flag_types/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientFlagTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientFlagTypesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_flag_types(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientFlagTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientFlagTypesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientFlagTypesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_flag_types(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientFlagTypesIdMutationKey() {
  return ['api', '/api/patient_flag_types/{id}', 'PUT'] as const
}

export function getPutApiPatientFlagTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_flag_types>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientFlagTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_flag_types(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientFlagTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_flag_types>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['put']>[1]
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
  const mutationDefaults = getPutApiPatientFlagTypesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientFlagTypesIdMutationKey() {
  return ['api', '/api/patient_flag_types/{id}', 'PATCH'] as const
}

export function getPatchApiPatientFlagTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_flag_types>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientFlagTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_flag_types(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientFlagTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_flag_types>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_flag_types>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientFlagTypesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPatientInterventionsQueryKey(
  options?: Parameters<typeof client.api.patient_interventions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_interventions', keyArgs] as const
}

export function getApiPatientInterventionsQueryOptions(
  options?: Parameters<typeof client.api.patient_interventions.get>[0],
) {
  return {
    queryKey: getApiPatientInterventionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_interventions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientInterventions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_interventions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientInterventionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_interventions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientInterventionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_interventions.get({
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

export function getPostApiPatientInterventionsMutationKey() {
  return ['api', '/api/patient_interventions', 'POST'] as const
}

export function getPostApiPatientInterventionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_interventions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_interventions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_interventions.post>[0]
      options?: Parameters<typeof client.api.patient_interventions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientInterventionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_interventions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientInterventions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_interventions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_interventions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_interventions.post>[0]
            options?: Parameters<typeof client.api.patient_interventions.post>[1]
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
  const mutationDefaults = getPostApiPatientInterventionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientInterventionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_interventions/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientInterventionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientInterventionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_interventions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientInterventionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientInterventionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientInterventionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_interventions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientInterventionsIdMutationKey() {
  return ['api', '/api/patient_interventions/{id}', 'PUT'] as const
}

export function getPutApiPatientInterventionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_interventions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_interventions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientInterventionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_interventions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientInterventionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_interventions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_interventions>['put']>[1]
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
  const mutationDefaults = getPutApiPatientInterventionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientInterventionsIdMutationKey() {
  return ['api', '/api/patient_interventions/{id}', 'PATCH'] as const
}

export function getPatchApiPatientInterventionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_interventions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_interventions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientInterventionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_interventions(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientInterventionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_interventions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_interventions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_interventions>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientInterventionsIdMutationOptions<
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

export function getApiPatientLabResultsQueryKey(
  options?: Parameters<typeof client.api.patient_lab_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_lab_results', keyArgs] as const
}

export function getApiPatientLabResultsQueryOptions(
  options?: Parameters<typeof client.api.patient_lab_results.get>[0],
) {
  return {
    queryKey: getApiPatientLabResultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_lab_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientLabResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientLabResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_lab_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientLabResultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_lab_results.get({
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

export function getPostApiPatientLabResultsMutationKey() {
  return ['api', '/api/patient_lab_results', 'POST'] as const
}

export function getPostApiPatientLabResultsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_lab_results.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_lab_results.post>[0]
      options?: Parameters<typeof client.api.patient_lab_results.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientLabResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_lab_results.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientLabResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_lab_results.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_lab_results.post>[0]
            options?: Parameters<typeof client.api.patient_lab_results.post>[1]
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
  const mutationDefaults = getPostApiPatientLabResultsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientLabResultsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_lab_results/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientLabResultsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientLabResultsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_lab_results(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientLabResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientLabResultsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientLabResultsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_lab_results(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientLabResultsIdMutationKey() {
  return ['api', '/api/patient_lab_results/{id}', 'PUT'] as const
}

export function getPutApiPatientLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_lab_results(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['put']>[1]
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
  const mutationDefaults = getPutApiPatientLabResultsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPatientLabResultsIdMutationKey() {
  return ['api', '/api/patient_lab_results/{id}', 'DELETE'] as const
}

export function getDeleteApiPatientLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatientLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_lab_results(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPatientLabResultsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientLabResultsIdMutationKey() {
  return ['api', '/api/patient_lab_results/{id}', 'PATCH'] as const
}

export function getPatchApiPatientLabResultsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientLabResultsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_lab_results(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_lab_results>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_lab_results>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientLabResultsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPatientMessagesQueryKey(
  options?: Parameters<typeof client.api.patient_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_messages', keyArgs] as const
}

export function getApiPatientMessagesQueryOptions(
  options?: Parameters<typeof client.api.patient_messages.get>[0],
) {
  return {
    queryKey: getApiPatientMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_messages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_messages.get({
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

export function getPostApiPatientMessagesMutationKey() {
  return ['api', '/api/patient_messages', 'POST'] as const
}

export function getPostApiPatientMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.patient_messages.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_messages.post>[0]
      options?: Parameters<typeof client.api.patient_messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_messages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_messages.post>[0]
            options?: Parameters<typeof client.api.patient_messages.post>[1]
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
  const mutationDefaults = getPostApiPatientMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_messages/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientMessagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientMessagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientMessagesIdMutationKey() {
  return ['api', '/api/patient_messages/{id}', 'PUT'] as const
}

export function getPutApiPatientMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_messages>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_messages>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_messages(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_messages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_messages>['put']>[1]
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
  const mutationDefaults = getPutApiPatientMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientMessagesIdMutationKey() {
  return ['api', '/api/patient_messages/{id}', 'PATCH'] as const
}

export function getPatchApiPatientMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_messages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_messages(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_messages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_messages>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientMessagesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPatientPaymentLogQueryKey(
  options?: Parameters<typeof client.api.patient_payment_log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payment_log', keyArgs] as const
}

export function getApiPatientPaymentLogQueryOptions(
  options?: Parameters<typeof client.api.patient_payment_log.get>[0],
) {
  return {
    queryKey: getApiPatientPaymentLogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_payment_log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPaymentLog<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payment_log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPaymentLogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_payment_log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientPaymentLogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_payment_log.get({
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

export function getApiPatientPaymentLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payment_log>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payment_log/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientPaymentLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payment_log>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientPaymentLogIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_payment_log(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPaymentLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payment_log>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPaymentLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientPaymentLogIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_payment_log(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatientPaymentsQueryKey(
  options?: Parameters<typeof client.api.patient_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payments', keyArgs] as const
}

export function getApiPatientPaymentsQueryOptions(
  options?: Parameters<typeof client.api.patient_payments.get>[0],
) {
  return {
    queryKey: getApiPatientPaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_payments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_payments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientPaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_payments.get({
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

export function getPostApiPatientPaymentsMutationKey() {
  return ['api', '/api/patient_payments', 'POST'] as const
}

export function getPostApiPatientPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.patient_payments.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_payments.post>[0]
      options?: Parameters<typeof client.api.patient_payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_payments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_payments.post>[0]
            options?: Parameters<typeof client.api.patient_payments.post>[1]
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
  const mutationDefaults = getPostApiPatientPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientPaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payments/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientPaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientPaymentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientPaymentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatientPhysicalExamsQueryKey(
  options?: Parameters<typeof client.api.patient_physical_exams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_physical_exams', keyArgs] as const
}

export function getApiPatientPhysicalExamsQueryOptions(
  options?: Parameters<typeof client.api.patient_physical_exams.get>[0],
) {
  return {
    queryKey: getApiPatientPhysicalExamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_physical_exams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPhysicalExams<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPhysicalExamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_physical_exams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientPhysicalExamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_physical_exams.get({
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

export function getPostApiPatientPhysicalExamsMutationKey() {
  return ['api', '/api/patient_physical_exams', 'POST'] as const
}

export function getPostApiPatientPhysicalExamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_physical_exams.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_physical_exams.post>[0]
      options?: Parameters<typeof client.api.patient_physical_exams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientPhysicalExamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_physical_exams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientPhysicalExams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_physical_exams.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_physical_exams.post>[0]
            options?: Parameters<typeof client.api.patient_physical_exams.post>[1]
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
  const mutationDefaults = getPostApiPatientPhysicalExamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientPhysicalExamsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_physical_exams/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientPhysicalExamsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientPhysicalExamsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_physical_exams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientPhysicalExamsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientPhysicalExamsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientPhysicalExamsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_physical_exams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientPhysicalExamsIdMutationKey() {
  return ['api', '/api/patient_physical_exams/{id}', 'PUT'] as const
}

export function getPutApiPatientPhysicalExamsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientPhysicalExamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_physical_exams(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientPhysicalExamsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['put']>[1]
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
  const mutationDefaults = getPutApiPatientPhysicalExamsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientPhysicalExamsIdMutationKey() {
  return ['api', '/api/patient_physical_exams/{id}', 'PATCH'] as const
}

export function getPatchApiPatientPhysicalExamsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientPhysicalExamsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_physical_exams(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientPhysicalExamsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_physical_exams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientPhysicalExamsIdMutationOptions<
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

export function getApiPatientRiskAssessmentsQueryKey(
  options?: Parameters<typeof client.api.patient_risk_assessments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_risk_assessments', keyArgs] as const
}

export function getApiPatientRiskAssessmentsQueryOptions(
  options?: Parameters<typeof client.api.patient_risk_assessments.get>[0],
) {
  return {
    queryKey: getApiPatientRiskAssessmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_risk_assessments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientRiskAssessments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientRiskAssessmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_risk_assessments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientRiskAssessmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_risk_assessments.get({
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

export function getPostApiPatientRiskAssessmentsMutationKey() {
  return ['api', '/api/patient_risk_assessments', 'POST'] as const
}

export function getPostApiPatientRiskAssessmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_risk_assessments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_risk_assessments.post>[0]
      options?: Parameters<typeof client.api.patient_risk_assessments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientRiskAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_risk_assessments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientRiskAssessments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_risk_assessments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_risk_assessments.post>[0]
            options?: Parameters<typeof client.api.patient_risk_assessments.post>[1]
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
  const mutationDefaults = getPostApiPatientRiskAssessmentsMutationOptions<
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

export function getApiPatientRiskAssessmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_risk_assessments/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientRiskAssessmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientRiskAssessmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_risk_assessments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientRiskAssessmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientRiskAssessmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientRiskAssessmentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_risk_assessments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientRiskAssessmentsIdMutationKey() {
  return ['api', '/api/patient_risk_assessments/{id}', 'PUT'] as const
}

export function getPutApiPatientRiskAssessmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientRiskAssessmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_risk_assessments(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientRiskAssessmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['put']>[1]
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
  const mutationDefaults = getPutApiPatientRiskAssessmentsIdMutationOptions<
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

export function getPatchApiPatientRiskAssessmentsIdMutationKey() {
  return ['api', '/api/patient_risk_assessments/{id}', 'PATCH'] as const
}

export function getPatchApiPatientRiskAssessmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientRiskAssessmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_risk_assessments(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientRiskAssessmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_risk_assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientRiskAssessmentsIdMutationOptions<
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

export function getApiPatientVaccineRecordsQueryKey(
  options?: Parameters<typeof client.api.patient_vaccine_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_vaccine_records', keyArgs] as const
}

export function getApiPatientVaccineRecordsQueryOptions(
  options?: Parameters<typeof client.api.patient_vaccine_records.get>[0],
) {
  return {
    queryKey: getApiPatientVaccineRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patient_vaccine_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientVaccineRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientVaccineRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_vaccine_records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientVaccineRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patient_vaccine_records.get({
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

export function getPostApiPatientVaccineRecordsMutationKey() {
  return ['api', '/api/patient_vaccine_records', 'POST'] as const
}

export function getPostApiPatientVaccineRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_vaccine_records.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patient_vaccine_records.post>[0]
      options?: Parameters<typeof client.api.patient_vaccine_records.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientVaccineRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patient_vaccine_records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientVaccineRecords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patient_vaccine_records.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patient_vaccine_records.post>[0]
            options?: Parameters<typeof client.api.patient_vaccine_records.post>[1]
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
  const mutationDefaults = getPostApiPatientVaccineRecordsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientVaccineRecordsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_vaccine_records/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientVaccineRecordsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientVaccineRecordsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patient_vaccine_records(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientVaccineRecordsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientVaccineRecordsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientVaccineRecordsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patient_vaccine_records(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientVaccineRecordsIdMutationKey() {
  return ['api', '/api/patient_vaccine_records/{id}', 'PUT'] as const
}

export function getPutApiPatientVaccineRecordsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientVaccineRecordsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_vaccine_records(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientVaccineRecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['put']>[1]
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
  const mutationDefaults = getPutApiPatientVaccineRecordsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientVaccineRecordsIdMutationKey() {
  return ['api', '/api/patient_vaccine_records/{id}', 'PATCH'] as const
}

export function getPatchApiPatientVaccineRecordsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientVaccineRecordsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patient_vaccine_records(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientVaccineRecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patient_vaccine_records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientVaccineRecordsIdMutationOptions<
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

export function getApiPatientsQueryKey(options?: Parameters<typeof client.api.patients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients', keyArgs] as const
}

export function getApiPatientsQueryOptions(
  options?: Parameters<typeof client.api.patients.get>[0],
) {
  return {
    queryKey: getApiPatientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatients<
  TData = Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPatientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patients.get({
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

export function getPostApiPatientsMutationKey() {
  return ['api', '/api/patients', 'POST'] as const
}

export function getPostApiPatientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.patients.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patients.post>[0]
      options?: Parameters<typeof client.api.patients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.patients.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patients.post>[0]
            options?: Parameters<typeof client.api.patients.post>[1]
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
  const mutationDefaults = getPostApiPatientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientsIdMutationKey() {
  return ['api', '/api/patients/{id}', 'PUT'] as const
}

export function getPutApiPatientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients>['put']>[1]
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
  const mutationDefaults = getPutApiPatientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPatientsIdMutationKey() {
  return ['api', '/api/patients/{id}', 'DELETE'] as const
}

export function getDeleteApiPatientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPatientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiPatientsIdMutationKey() {
  return ['api', '/api/patients/{id}', 'PATCH'] as const
}

export function getPatchApiPatientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientsIdCcdaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/ccda', toValue(params), keyArgs] as const
}

export function getApiPatientsIdCcdaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientsIdCcdaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .ccda.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsIdCcda<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsIdCcdaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientsIdCcdaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patients(toValue(params))
          .ccda.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatientsIdOnpatientAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/onpatient_access', toValue(params), keyArgs] as const
}

export function getApiPatientsIdOnpatientAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientsIdOnpatientAccessQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .onpatient_access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsIdOnpatientAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsIdOnpatientAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientsIdOnpatientAccessQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patients(toValue(params))
          .onpatient_access.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPatientsIdOnpatientAccessMutationKey() {
  return ['api', '/api/patients/{id}/onpatient_access', 'POST'] as const
}

export function getPostApiPatientsIdOnpatientAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientsIdOnpatientAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .onpatient_access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientsIdOnpatientAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.patients>['onpatient_access']['post']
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
  const mutationDefaults = getPostApiPatientsIdOnpatientAccessMutationOptions<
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

export function getDeleteApiPatientsIdOnpatientAccessMutationKey() {
  return ['api', '/api/patients/{id}/onpatient_access', 'DELETE'] as const
}

export function getDeleteApiPatientsIdOnpatientAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatientsIdOnpatientAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .onpatient_access.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatientsIdOnpatientAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.patients>['onpatient_access']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.patients>['onpatient_access']['delete']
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
  const mutationDefaults = getDeleteApiPatientsIdOnpatientAccessMutationOptions<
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

export function getApiPatientsIdQrda1QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/qrda1', toValue(params), keyArgs] as const
}

export function getApiPatientsIdQrda1QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientsIdQrda1QueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patients(toValue(params))
        .qrda1.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsIdQrda1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsIdQrda1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientsIdQrda1QueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patients(toValue(params))
          .qrda1.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPatientsSummaryQueryKey(
  options?: Parameters<typeof client.api.patients_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients_summary', keyArgs] as const
}

export function getApiPatientsSummaryQueryOptions(
  options?: Parameters<typeof client.api.patients_summary.get>[0],
) {
  return {
    queryKey: getApiPatientsSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.patients_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patients_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patients_summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.patients_summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patients_summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPatientsSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.patients_summary.get({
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

export function getPostApiPatientsSummaryMutationKey() {
  return ['api', '/api/patients_summary', 'POST'] as const
}

export function getPostApiPatientsSummaryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.patients_summary.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.patients_summary.post>[0]
      options?: Parameters<typeof client.api.patients_summary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPatientsSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients_summary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPatientsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.patients_summary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.patients_summary.post>[0]
            options?: Parameters<typeof client.api.patients_summary.post>[1]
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
  const mutationDefaults = getPostApiPatientsSummaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPatientsSummaryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients_summary/{id}', toValue(params), keyArgs] as const
}

export function getApiPatientsSummaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPatientsSummaryIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .patients_summary(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPatientsSummaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPatientsSummaryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPatientsSummaryIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .patients_summary(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPatientsSummaryIdMutationKey() {
  return ['api', '/api/patients_summary/{id}', 'PUT'] as const
}

export function getPutApiPatientsSummaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients_summary>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients_summary>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPatientsSummaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.patients_summary(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients_summary>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients_summary>['put']>[1]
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
  const mutationDefaults = getPutApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPatientsSummaryIdMutationKey() {
  return ['api', '/api/patients_summary/{id}', 'DELETE'] as const
}

export function getDeleteApiPatientsSummaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients_summary>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients_summary>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPatientsSummaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patients_summary(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients_summary>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients_summary>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiPatientsSummaryIdMutationKey() {
  return ['api', '/api/patients_summary/{id}', 'PATCH'] as const
}

export function getPatchApiPatientsSummaryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.patients_summary>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.patients_summary>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPatientsSummaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .patients_summary(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.patients_summary>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.patients_summary>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.patients_summary>['patch']>[1]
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
  const mutationDefaults = getPatchApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPrescriptionMessagesQueryKey(
  options?: Parameters<typeof client.api.prescription_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prescription_messages', keyArgs] as const
}

export function getApiPrescriptionMessagesQueryOptions(
  options?: Parameters<typeof client.api.prescription_messages.get>[0],
) {
  return {
    queryKey: getApiPrescriptionMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.prescription_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPrescriptionMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prescription_messages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPrescriptionMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prescription_messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPrescriptionMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.prescription_messages.get({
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

export function getApiPrescriptionMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.prescription_messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prescription_messages/{id}', toValue(params), keyArgs] as const
}

export function getApiPrescriptionMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.prescription_messages>[0]>,
  options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPrescriptionMessagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .prescription_messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPrescriptionMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.prescription_messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPrescriptionMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPrescriptionMessagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .prescription_messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiProblemsQueryKey(options?: Parameters<typeof client.api.problems.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/problems', keyArgs] as const
}

export function getApiProblemsQueryOptions(
  options?: Parameters<typeof client.api.problems.get>[0],
) {
  return {
    queryKey: getApiProblemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.problems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProblems<
  TData = Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProblemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.problems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProblemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.problems.get({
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

export function getPostApiProblemsMutationKey() {
  return ['api', '/api/problems', 'POST'] as const
}

export function getPostApiProblemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.problems.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.problems.post>[0]
      options?: Parameters<typeof client.api.problems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiProblemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.problems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiProblems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.problems.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.problems.post>[0]
            options?: Parameters<typeof client.api.problems.post>[1]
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
  const mutationDefaults = getPostApiProblemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProblemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/problems/{id}', toValue(params), keyArgs] as const
}

export function getApiProblemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>,
  options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProblemsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .problems(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiProblemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProblemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiProblemsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .problems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiProblemsIdMutationKey() {
  return ['api', '/api/problems/{id}', 'PUT'] as const
}

export function getPutApiProblemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.problems>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.problems>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.problems>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiProblemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.problems(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.problems>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.problems>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.problems>['put']>[1]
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
  const mutationDefaults = getPutApiProblemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiProblemsIdMutationKey() {
  return ['api', '/api/problems/{id}', 'PATCH'] as const
}

export function getPatchApiProblemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.problems>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.problems>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.problems>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiProblemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.problems(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.problems>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.problems>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.problems>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.problems>['patch']>[1]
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
  const mutationDefaults = getPatchApiProblemsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiProceduresQueryKey(
  options?: Parameters<typeof client.api.procedures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/procedures', keyArgs] as const
}

export function getApiProceduresQueryOptions(
  options?: Parameters<typeof client.api.procedures.get>[0],
) {
  return {
    queryKey: getApiProceduresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.procedures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiProcedures<
  TData = Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.procedures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
          ReturnType<typeof getApiProceduresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.procedures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiProceduresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.procedures.get({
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

export function getApiProceduresIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.procedures>[0]>,
  options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/procedures/{id}', toValue(params), keyArgs] as const
}

export function getApiProceduresIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.procedures>[0]>,
  options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiProceduresIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .procedures(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiProceduresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.procedures>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiProceduresIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiProceduresIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .procedures(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiReminderProfilesQueryKey(
  options?: Parameters<typeof client.api.reminder_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/reminder_profiles', keyArgs] as const
}

export function getApiReminderProfilesQueryOptions(
  options?: Parameters<typeof client.api.reminder_profiles.get>[0],
) {
  return {
    queryKey: getApiReminderProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.reminder_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiReminderProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReminderProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reminder_profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiReminderProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.reminder_profiles.get({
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

export function getPostApiReminderProfilesMutationKey() {
  return ['api', '/api/reminder_profiles', 'POST'] as const
}

export function getPostApiReminderProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.reminder_profiles.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.reminder_profiles.post>[0]
      options?: Parameters<typeof client.api.reminder_profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReminderProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reminder_profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReminderProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.reminder_profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.reminder_profiles.post>[0]
            options?: Parameters<typeof client.api.reminder_profiles.post>[1]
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
  const mutationDefaults = getPostApiReminderProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiReminderProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/reminder_profiles/{id}', toValue(params), keyArgs] as const
}

export function getApiReminderProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiReminderProfilesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .reminder_profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiReminderProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiReminderProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiReminderProfilesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .reminder_profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiReminderProfilesIdMutationKey() {
  return ['api', '/api/reminder_profiles/{id}', 'PUT'] as const
}

export function getPutApiReminderProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiReminderProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.reminder_profiles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['put']>[1]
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
  const mutationDefaults = getPutApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiReminderProfilesIdMutationKey() {
  return ['api', '/api/reminder_profiles/{id}', 'DELETE'] as const
}

export function getDeleteApiReminderProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiReminderProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .reminder_profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['delete']>[1]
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
  const mutationDefaults = getDeleteApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiReminderProfilesIdMutationKey() {
  return ['api', '/api/reminder_profiles/{id}', 'PATCH'] as const
}

export function getPatchApiReminderProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiReminderProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api
        .reminder_profiles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.reminder_profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.reminder_profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['patch']>[1]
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
  const mutationDefaults = getPatchApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiSublabsQueryKey(options?: Parameters<typeof client.api.sublabs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/sublabs', keyArgs] as const
}

export function getApiSublabsQueryOptions(options?: Parameters<typeof client.api.sublabs.get>[0]) {
  return {
    queryKey: getApiSublabsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.sublabs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSublabs<
  TData = Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSublabsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.sublabs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSublabsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.sublabs.get({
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

export function getPostApiSublabsMutationKey() {
  return ['api', '/api/sublabs', 'POST'] as const
}

export function getPostApiSublabsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.sublabs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.sublabs.post>[0]
      options?: Parameters<typeof client.api.sublabs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSublabsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.sublabs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSublabs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.sublabs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.sublabs.post>[0]
            options?: Parameters<typeof client.api.sublabs.post>[1]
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
  const mutationDefaults = getPostApiSublabsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSublabsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
) {
  return ['api', '/api/sublabs/{id}', toValue(params)] as const
}

export function getApiSublabsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.sublabs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSublabsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .sublabs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSublabsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSublabsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.sublabs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSublabsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .sublabs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiSublabsIdMutationKey() {
  return ['api', '/api/sublabs/{id}', 'PUT'] as const
}

export function getPutApiSublabsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.sublabs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.sublabs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiSublabsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.sublabs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.sublabs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.sublabs>['put']>[1]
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
  const mutationDefaults = getPutApiSublabsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiSublabsIdMutationKey() {
  return ['api', '/api/sublabs/{id}', 'DELETE'] as const
}

export function getDeleteApiSublabsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.sublabs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.sublabs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSublabsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.sublabs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.sublabs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.sublabs>['delete']>[1]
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
  const mutationDefaults = getDeleteApiSublabsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiSublabsIdMutationKey() {
  return ['api', '/api/sublabs/{id}', 'PATCH'] as const
}

export function getPatchApiSublabsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.sublabs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.sublabs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiSublabsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.sublabs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.sublabs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.sublabs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.sublabs>['patch']>[1]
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
  const mutationDefaults = getPatchApiSublabsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskCategoriesQueryKey(
  options?: Parameters<typeof client.api.task_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_categories', keyArgs] as const
}

export function getApiTaskCategoriesQueryOptions(
  options?: Parameters<typeof client.api.task_categories.get>[0],
) {
  return {
    queryKey: getApiTaskCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.task_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.task_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTaskCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.task_categories.get({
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

export function getPostApiTaskCategoriesMutationKey() {
  return ['api', '/api/task_categories', 'POST'] as const
}

export function getPostApiTaskCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_categories.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.task_categories.post>[0]
      options?: Parameters<typeof client.api.task_categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaskCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_categories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.task_categories.post>[0]
            options?: Parameters<typeof client.api.task_categories.post>[1]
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
  const mutationDefaults = getPostApiTaskCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_categories/{id}', toValue(params), keyArgs] as const
}

export function getApiTaskCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTaskCategoriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .task_categories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTaskCategoriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .task_categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTaskCategoriesIdMutationKey() {
  return ['api', '/api/task_categories/{id}', 'PUT'] as const
}

export function getPutApiTaskCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_categories>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTaskCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_categories(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTaskCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_categories>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_categories>['put']>[1]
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
  const mutationDefaults = getPutApiTaskCategoriesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTaskCategoriesIdMutationKey() {
  return ['api', '/api/task_categories/{id}', 'PATCH'] as const
}

export function getPatchApiTaskCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_categories>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_categories>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTaskCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_categories(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTaskCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_categories>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_categories>['patch']>[1]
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
  const mutationDefaults = getPatchApiTaskCategoriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTaskNotesQueryKey(options?: Parameters<typeof client.api.task_notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_notes', keyArgs] as const
}

export function getApiTaskNotesQueryOptions(
  options?: Parameters<typeof client.api.task_notes.get>[0],
) {
  return {
    queryKey: getApiTaskNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.task_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskNotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTaskNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTaskNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.task_notes.get({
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

export function getPostApiTaskNotesMutationKey() {
  return ['api', '/api/task_notes', 'POST'] as const
}

export function getPostApiTaskNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_notes.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.task_notes.post>[0]
      options?: Parameters<typeof client.api.task_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaskNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.task_notes.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.task_notes.post>[0]
            options?: Parameters<typeof client.api.task_notes.post>[1]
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
  const mutationDefaults = getPostApiTaskNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskNotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_notes/{id}', toValue(params), keyArgs] as const
}

export function getApiTaskNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTaskNotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .task_notes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTaskNotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .task_notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTaskNotesIdMutationKey() {
  return ['api', '/api/task_notes/{id}', 'PUT'] as const
}

export function getPutApiTaskNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_notes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_notes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTaskNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_notes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTaskNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_notes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_notes>['put']>[1]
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
  const mutationDefaults = getPutApiTaskNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTaskNotesIdMutationKey() {
  return ['api', '/api/task_notes/{id}', 'PATCH'] as const
}

export function getPatchApiTaskNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_notes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_notes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTaskNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_notes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTaskNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_notes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_notes>['patch']>[1]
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
  const mutationDefaults = getPatchApiTaskNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskStatusesQueryKey(
  options?: Parameters<typeof client.api.task_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_statuses', keyArgs] as const
}

export function getApiTaskStatusesQueryOptions(
  options?: Parameters<typeof client.api.task_statuses.get>[0],
) {
  return {
    queryKey: getApiTaskStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.task_statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.task_statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTaskStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.task_statuses.get({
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

export function getPostApiTaskStatusesMutationKey() {
  return ['api', '/api/task_statuses', 'POST'] as const
}

export function getPostApiTaskStatusesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_statuses.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.task_statuses.post>[0]
      options?: Parameters<typeof client.api.task_statuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_statuses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.task_statuses.post>[0]
            options?: Parameters<typeof client.api.task_statuses.post>[1]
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
  const mutationDefaults = getPostApiTaskStatusesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskStatusesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_statuses/{id}', toValue(params), keyArgs] as const
}

export function getApiTaskStatusesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTaskStatusesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .task_statuses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskStatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskStatusesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTaskStatusesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .task_statuses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTaskStatusesIdMutationKey() {
  return ['api', '/api/task_statuses/{id}', 'PUT'] as const
}

export function getPutApiTaskStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_statuses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_statuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTaskStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_statuses(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_statuses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_statuses>['put']>[1]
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
  const mutationDefaults = getPutApiTaskStatusesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTaskStatusesIdMutationKey() {
  return ['api', '/api/task_statuses/{id}', 'PATCH'] as const
}

export function getPatchApiTaskStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_statuses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_statuses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTaskStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_statuses(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_statuses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_statuses>['patch']>[1]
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
  const mutationDefaults = getPatchApiTaskStatusesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskTemplatesQueryKey(
  options?: Parameters<typeof client.api.task_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_templates', keyArgs] as const
}

export function getApiTaskTemplatesQueryOptions(
  options?: Parameters<typeof client.api.task_templates.get>[0],
) {
  return {
    queryKey: getApiTaskTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.task_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.task_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTaskTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.task_templates.get({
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

export function getPostApiTaskTemplatesMutationKey() {
  return ['api', '/api/task_templates', 'POST'] as const
}

export function getPostApiTaskTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_templates.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.task_templates.post>[0]
      options?: Parameters<typeof client.api.task_templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTaskTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.task_templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.task_templates.post>[0]
            options?: Parameters<typeof client.api.task_templates.post>[1]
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
  const mutationDefaults = getPostApiTaskTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTaskTemplatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_templates/{id}', toValue(params), keyArgs] as const
}

export function getApiTaskTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>,
  options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTaskTemplatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .task_templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTaskTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTaskTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTaskTemplatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .task_templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTaskTemplatesIdMutationKey() {
  return ['api', '/api/task_templates/{id}', 'PUT'] as const
}

export function getPutApiTaskTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTaskTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_templates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTaskTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_templates>['put']>[1]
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
  const mutationDefaults = getPutApiTaskTemplatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTaskTemplatesIdMutationKey() {
  return ['api', '/api/task_templates/{id}', 'PATCH'] as const
}

export function getPatchApiTaskTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.task_templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.task_templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTaskTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task_templates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTaskTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.task_templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.task_templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.task_templates>['patch']>[1]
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
  const mutationDefaults = getPatchApiTaskTemplatesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return {
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tasks.get({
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

export function getPostApiTasksMutationKey() {
  return ['api', '/api/tasks', 'POST'] as const
}

export function getPostApiTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.tasks.post>[0]
      options?: Parameters<typeof client.api.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.tasks.post>[0]
            options?: Parameters<typeof client.api.tasks.post>[1]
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
  const mutationDefaults = getPostApiTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTasksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks/{id}', toValue(params), keyArgs] as const
}

export function getApiTasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'PUT'] as const
}

export function getPutApiTasksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['put']>[1]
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
  const mutationDefaults = getPutApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'PATCH'] as const
}

export function getPatchApiTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tasks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.tasks>['patch']>[1]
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
  const mutationDefaults = getPatchApiTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTransactionsQueryKey(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions', keyArgs] as const
}

export function getApiTransactionsQueryOptions(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  return {
    queryKey: getApiTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.transactions.get({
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

export function getApiTransactionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions/{id}', toValue(params), keyArgs] as const
}

export function getApiTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTransactionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .transactions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.transactions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTransactionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserGroupsQueryKey(
  options?: Parameters<typeof client.api.user_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user_groups', keyArgs] as const
}

export function getApiUserGroupsQueryOptions(
  options?: Parameters<typeof client.api.user_groups.get>[0],
) {
  return {
    queryKey: getApiUserGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserGroups<
  TData = Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user_groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user_groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user_groups.get({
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

export function getApiUserGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user_groups/{id}', toValue(params), keyArgs] as const
}

export function getApiUserGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user_groups>[0]>,
  options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserGroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .user_groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.user_groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserGroupsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .user_groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions(options?: Parameters<typeof client.api.users.get>[0]) {
  return {
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.get({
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

export function getApiUsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', toValue(params), keyArgs] as const
}

export function getApiUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUsersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUsersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
