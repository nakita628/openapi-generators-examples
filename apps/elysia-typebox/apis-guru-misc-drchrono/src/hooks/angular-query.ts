import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAllergiesQueryKey(options?: Parameters<typeof client.api.allergies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/allergies', keyArgs] as const
}

export function getApiAllergiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.get>>['error'], null>,
>(options?: Parameters<typeof client.api.allergies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAllergiesQueryKey>
  >({
    queryKey: getApiAllergiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.allergies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAllergies<
  TData = Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.allergies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAllergiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.allergies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAllergiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAllergies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.allergies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.allergies.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.allergies.post>[0]
          options?: Parameters<typeof client.api.allergies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAllergiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAllergiesIdQueryKey(
  params: Parameters<typeof client.api.allergies>[0],
  options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/allergies/{id}', params, keyArgs] as const
}

export function getApiAllergiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.allergies>[0],
  options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAllergiesIdQueryKey>
  >({
    queryKey: getApiAllergiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .allergies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAllergiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.allergies>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.allergies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAllergiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.allergies>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAllergiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.allergies>[0]) {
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
      const { data, error } = await client.api.allergies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiAllergiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.allergies>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAllergiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.allergies>[0]) {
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
      const { data, error } = await client.api.allergies(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAllergiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.allergies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.allergies>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAllergiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAmendmentsQueryKey(
  options?: Parameters<typeof client.api.amendments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/amendments', keyArgs] as const
}

export function getApiAmendmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.amendments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAmendmentsQueryKey>
  >({
    queryKey: getApiAmendmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.amendments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAmendments<
  TData = Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.amendments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAmendmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.amendments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAmendmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAmendments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.amendments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.amendments.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.amendments.post>[0]
          options?: Parameters<typeof client.api.amendments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAmendmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAmendmentsIdQueryKey(
  params: Parameters<typeof client.api.amendments>[0],
  options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/amendments/{id}', params, keyArgs] as const
}

export function getApiAmendmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.amendments>[0],
  options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAmendmentsIdQueryKey>
  >({
    queryKey: getApiAmendmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .amendments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAmendmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.amendments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.amendments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAmendmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.amendments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAmendmentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.amendments>[0]) {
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
      const { data, error } = await client.api.amendments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.amendments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.amendments>[0]) {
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
      const { data, error } = await client.api.amendments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.amendments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.amendments>[0]) {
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
      const { data, error } = await client.api.amendments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAmendmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.amendments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.amendments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAmendmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentProfilesQueryKey(
  options?: Parameters<typeof client.api.appointment_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_profiles', keyArgs] as const
}

export function getApiAppointmentProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.appointment_profiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentProfilesQueryKey>
  >({
    queryKey: getApiAppointmentProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.appointment_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointmentProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.appointment_profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointment_profiles.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAppointmentProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAppointmentProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAppointmentProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentProfilesIdQueryKey(
  params: Parameters<typeof client.api.appointment_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_profiles/{id}', params, keyArgs] as const
}

export function getApiAppointmentProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.appointment_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentProfilesIdQueryKey>
  >({
    queryKey: getApiAppointmentProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .appointment_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointmentProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.appointment_profiles>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointment_profiles>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAppointmentProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_profiles>[0]) {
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
      const { data, error } = await client.api.appointment_profiles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAppointmentProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_profiles>[0]) {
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
      const { data, error } = await client.api.appointment_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAppointmentProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_profiles>[0]) {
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
      const { data, error } = await client.api.appointment_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAppointmentProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAppointmentProfilesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentTemplatesQueryKey(
  options?: Parameters<typeof client.api.appointment_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_templates', keyArgs] as const
}

export function getApiAppointmentTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.appointment_templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentTemplatesQueryKey>
  >({
    queryKey: getApiAppointmentTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.appointment_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointmentTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointment_templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.appointment_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointment_templates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAppointmentTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAppointmentTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.appointment_templates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAppointmentTemplatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentTemplatesIdQueryKey(
  params: Parameters<typeof client.api.appointment_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointment_templates/{id}', params, keyArgs] as const
}

export function getApiAppointmentTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.appointment_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentTemplatesIdQueryKey>
  >({
    queryKey: getApiAppointmentTemplatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .appointment_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointmentTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.appointment_templates>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointment_templates>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAppointmentTemplatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_templates>[0]) {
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
      const { data, error } = await client.api.appointment_templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAppointmentTemplatesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_templates>[0]) {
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
      const { data, error } = await client.api.appointment_templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAppointmentTemplatesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointment_templates>[0]) {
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
      const { data, error } = await client.api.appointment_templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAppointmentTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointment_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointment_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAppointmentTemplatesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentsQueryKey(
  options?: Parameters<typeof client.api.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointments', keyArgs] as const
}

export function getApiAppointmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.appointments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentsQueryKey>
  >({
    queryKey: getApiAppointmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.appointments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointments<
  TData = Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.appointments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.appointments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAppointmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiAppointments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.appointments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.appointments.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.appointments.post>[0]
          options?: Parameters<typeof client.api.appointments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiAppointmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiAppointmentsIdQueryKey(
  params: Parameters<typeof client.api.appointments>[0],
  options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/appointments/{id}', params, keyArgs] as const
}

export function getApiAppointmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.appointments>[0],
  options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAppointmentsIdQueryKey>
  >({
    queryKey: getApiAppointmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .appointments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiAppointmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.appointments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.appointments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAppointmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.appointments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAppointmentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.appointments>[0]) {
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
      const { data, error } = await client.api.appointments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointments>[0]) {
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
      const { data, error } = await client.api.appointments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.appointments>[0]) {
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
      const { data, error } = await client.api.appointments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiAppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.appointments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.appointments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiAppointmentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiBillingProfilesQueryKey(
  options?: Parameters<typeof client.api.billing_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/billing_profiles', keyArgs] as const
}

export function getApiBillingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.billing_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.billing_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillingProfilesQueryKey>
  >({
    queryKey: getApiBillingProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.billing_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBillingProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.billing_profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBillingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing_profiles.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillingProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiBillingProfilesIdQueryKey(
  params: Parameters<typeof client.api.billing_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/billing_profiles/{id}', params, keyArgs] as const
}

export function getApiBillingProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.billing_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillingProfilesIdQueryKey>
  >({
    queryKey: getApiBillingProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .billing_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiBillingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.billing_profiles>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.billing_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiBillingProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.billing_profiles>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiBillingProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCarePlansQueryKey(options?: Parameters<typeof client.api.care_plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_plans', keyArgs] as const
}

export function getApiCarePlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_plans.get>>['error'], null>,
>(options?: Parameters<typeof client.api.care_plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCarePlansQueryKey>
  >({
    queryKey: getApiCarePlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.care_plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCarePlans<
  TData = Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.care_plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCarePlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.care_plans.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCarePlansQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiCarePlansIdQueryKey(
  params: Parameters<typeof client.api.care_plans>[0],
  options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_plans/{id}', params, keyArgs] as const
}

export function getApiCarePlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.care_plans>[0],
  options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCarePlansIdQueryKey>
  >({
    queryKey: getApiCarePlansIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .care_plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCarePlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.care_plans>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.care_plans>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCarePlansIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.care_plans>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCarePlansIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiCareTeamMembersQueryKey(
  options?: Parameters<typeof client.api.care_team_members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_team_members', keyArgs] as const
}

export function getApiCareTeamMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.care_team_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_team_members.get>>['error'], null>,
>(options?: Parameters<typeof client.api.care_team_members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.care_team_members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCareTeamMembersQueryKey>
  >({
    queryKey: getApiCareTeamMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.care_team_members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCareTeamMembers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.care_team_members.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.care_team_members.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.care_team_members.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCareTeamMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.care_team_members.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCareTeamMembersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiCareTeamMembersIdQueryKey(
  params: Parameters<typeof client.api.care_team_members>[0],
  options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/care_team_members/{id}', params, keyArgs] as const
}

export function getApiCareTeamMembersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.care_team_members>[0],
  options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCareTeamMembersIdQueryKey>
  >({
    queryKey: getApiCareTeamMembersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .care_team_members(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCareTeamMembersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.care_team_members>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.care_team_members>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCareTeamMembersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.care_team_members>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCareTeamMembersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiClaimBillingNotesQueryKey(
  options?: Parameters<typeof client.api.claim_billing_notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/claim_billing_notes', keyArgs] as const
}

export function getApiClaimBillingNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.claim_billing_notes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClaimBillingNotesQueryKey>
  >({
    queryKey: getApiClaimBillingNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.claim_billing_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClaimBillingNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.claim_billing_notes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClaimBillingNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.claim_billing_notes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClaimBillingNotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiClaimBillingNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.claim_billing_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClaimBillingNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClaimBillingNotesIdQueryKey(
  params: Parameters<typeof client.api.claim_billing_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/claim_billing_notes/{id}', params, keyArgs] as const
}

export function getApiClaimBillingNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.claim_billing_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClaimBillingNotesIdQueryKey>
  >({
    queryKey: getApiClaimBillingNotesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .claim_billing_notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClaimBillingNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.claim_billing_notes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.claim_billing_notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClaimBillingNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.claim_billing_notes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClaimBillingNotesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiClinicalNoteFieldTypesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_field_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_types', keyArgs] as const
}

export function getApiClinicalNoteFieldTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.clinical_note_field_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteFieldTypesQueryKey>
  >({
    queryKey: getApiClinicalNoteFieldTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.clinical_note_field_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteFieldTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.clinical_note_field_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteFieldTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_field_types.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClinicalNoteFieldTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiClinicalNoteFieldTypesIdQueryKey(
  params: Parameters<typeof client.api.clinical_note_field_types>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_types/{id}', params, keyArgs] as const
}

export function getApiClinicalNoteFieldTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.clinical_note_field_types>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteFieldTypesIdQueryKey>
  >({
    queryKey: getApiClinicalNoteFieldTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .clinical_note_field_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteFieldTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.clinical_note_field_types>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteFieldTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_field_types>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClinicalNoteFieldTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiClinicalNoteFieldValuesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_field_values.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_values', keyArgs] as const
}

export function getApiClinicalNoteFieldValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.clinical_note_field_values.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteFieldValuesQueryKey>
  >({
    queryKey: getApiClinicalNoteFieldValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.clinical_note_field_values.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteFieldValues<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.clinical_note_field_values.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteFieldValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_field_values.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClinicalNoteFieldValuesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiClinicalNoteFieldValues<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_field_values.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiClinicalNoteFieldValuesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClinicalNoteFieldValuesIdQueryKey(
  params: Parameters<typeof client.api.clinical_note_field_values>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_field_values/{id}', params, keyArgs] as const
}

export function getApiClinicalNoteFieldValuesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.clinical_note_field_values>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteFieldValuesIdQueryKey>
  >({
    queryKey: getApiClinicalNoteFieldValuesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .clinical_note_field_values(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteFieldValuesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.clinical_note_field_values>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteFieldValuesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_field_values>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClinicalNoteFieldValuesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.clinical_note_field_values>[0]) {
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
      const { data, error } = await client.api.clinical_note_field_values(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiClinicalNoteFieldValuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.clinical_note_field_values>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiClinicalNoteFieldValuesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.clinical_note_field_values>[0]) {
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
        .clinical_note_field_values(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiClinicalNoteFieldValuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_field_values>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.clinical_note_field_values>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiClinicalNoteFieldValuesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiClinicalNoteTemplatesQueryKey(
  options?: Parameters<typeof client.api.clinical_note_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_templates', keyArgs] as const
}

export function getApiClinicalNoteTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.clinical_note_templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteTemplatesQueryKey>
  >({
    queryKey: getApiClinicalNoteTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.clinical_note_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.clinical_note_templates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_note_templates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClinicalNoteTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiClinicalNoteTemplatesIdQueryKey(
  params: Parameters<typeof client.api.clinical_note_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_note_templates/{id}', params, keyArgs] as const
}

export function getApiClinicalNoteTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.clinical_note_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNoteTemplatesIdQueryKey>
  >({
    queryKey: getApiClinicalNoteTemplatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .clinical_note_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNoteTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.clinical_note_templates>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.clinical_note_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNoteTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_note_templates>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClinicalNoteTemplatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiClinicalNotesQueryKey(
  options?: Parameters<typeof client.api.clinical_notes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_notes', keyArgs] as const
}

export function getApiClinicalNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.clinical_notes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.clinical_notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.clinical_notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNotesQueryKey>
  >({
    queryKey: getApiClinicalNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.clinical_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.clinical_notes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.clinical_notes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.clinical_notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.clinical_notes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiClinicalNotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiClinicalNotesIdQueryKey(
  params: Parameters<typeof client.api.clinical_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/clinical_notes/{id}', params, keyArgs] as const
}

export function getApiClinicalNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.clinical_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiClinicalNotesIdQueryKey>
  >({
    queryKey: getApiClinicalNotesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .clinical_notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiClinicalNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.clinical_notes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.clinical_notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiClinicalNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.clinical_notes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiClinicalNotesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCommLogsQueryKey(options?: Parameters<typeof client.api.comm_logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comm_logs', keyArgs] as const
}

export function getApiCommLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comm_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommLogsQueryKey>
  >({
    queryKey: getApiCommLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comm_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCommLogs<
  TData = Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comm_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comm_logs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommLogsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiCommLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.comm_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.comm_logs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.comm_logs.post>[0]
          options?: Parameters<typeof client.api.comm_logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCommLogsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCommLogsIdQueryKey(
  params: Parameters<typeof client.api.comm_logs>[0],
  options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comm_logs/{id}', params, keyArgs] as const
}

export function getApiCommLogsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.comm_logs>[0],
  options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommLogsIdQueryKey>
  >({
    queryKey: getApiCommLogsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .comm_logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCommLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.comm_logs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommLogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.comm_logs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCommLogsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.comm_logs>[0]) {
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
      const { data, error } = await client.api.comm_logs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCommLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.comm_logs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCommLogsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.comm_logs>[0]) {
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
      const { data, error } = await client.api.comm_logs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiCommLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.comm_logs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.comm_logs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiCommLogsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiConsentFormsQueryKey(
  options?: Parameters<typeof client.api.consent_forms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent_forms', keyArgs] as const
}

export function getApiConsentFormsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent_forms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.get>>['error'], null>,
>(options?: Parameters<typeof client.api.consent_forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.consent_forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsentFormsQueryKey>
  >({
    queryKey: getApiConsentFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.consent_forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiConsentForms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.consent_forms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent_forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.consent_forms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConsentFormsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiConsentForms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.consent_forms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.consent_forms.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.consent_forms.post>[0]
          options?: Parameters<typeof client.api.consent_forms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiConsentFormsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiConsentFormsIdQueryKey(
  params: Parameters<typeof client.api.consent_forms>[0],
  options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/consent_forms/{id}', params, keyArgs] as const
}

export function getApiConsentFormsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.consent_forms>[0],
  options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiConsentFormsIdQueryKey>
  >({
    queryKey: getApiConsentFormsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .consent_forms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiConsentFormsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.consent_forms>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiConsentFormsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.consent_forms>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiConsentFormsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.consent_forms>[0]) {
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
      const { data, error } = await client.api.consent_forms(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiConsentFormsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.consent_forms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiConsentFormsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.consent_forms>[0]) {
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
      const { data, error } = await client.api.consent_forms(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiConsentFormsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.consent_forms>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.consent_forms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiConsentFormsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.consent_forms>[0]) {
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
        .consent_forms(params)
        .apply_to_appointment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiConsentFormsIdApplyToAppointment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['apply_to_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.consent_forms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiConsentFormsIdApplyToAppointmentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.consent_forms>[0]) {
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
        .consent_forms(params)
        .unapply_from_appointment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiConsentFormsIdUnapplyFromAppointment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.consent_forms>['unapply_from_appointment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.consent_forms>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiConsentFormsIdUnapplyFromAppointmentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomAppointmentFieldsQueryKey(
  options?: Parameters<typeof client.api.custom_appointment_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_appointment_fields', keyArgs] as const
}

export function getApiCustomAppointmentFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.custom_appointment_fields.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomAppointmentFieldsQueryKey>
  >({
    queryKey: getApiCustomAppointmentFieldsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.custom_appointment_fields.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomAppointmentFields<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.custom_appointment_fields.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomAppointmentFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_appointment_fields.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomAppointmentFieldsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiCustomAppointmentFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_appointment_fields.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCustomAppointmentFieldsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomAppointmentFieldsIdQueryKey(
  params: Parameters<typeof client.api.custom_appointment_fields>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_appointment_fields/{id}', params, keyArgs] as const
}

export function getApiCustomAppointmentFieldsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.custom_appointment_fields>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomAppointmentFieldsIdQueryKey>
  >({
    queryKey: getApiCustomAppointmentFieldsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .custom_appointment_fields(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomAppointmentFieldsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.custom_appointment_fields>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomAppointmentFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_appointment_fields>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomAppointmentFieldsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.custom_appointment_fields>[0]) {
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
      const { data, error } = await client.api.custom_appointment_fields(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCustomAppointmentFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.custom_appointment_fields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCustomAppointmentFieldsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.custom_appointment_fields>[0]) {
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
        .custom_appointment_fields(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiCustomAppointmentFieldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_appointment_fields>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.custom_appointment_fields>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiCustomAppointmentFieldsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomDemographicsQueryKey(
  options?: Parameters<typeof client.api.custom_demographics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_demographics', keyArgs] as const
}

export function getApiCustomDemographicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.get>>['error'], null>,
>(options?: Parameters<typeof client.api.custom_demographics.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomDemographicsQueryKey>
  >({
    queryKey: getApiCustomDemographicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.custom_demographics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomDemographics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.custom_demographics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomDemographicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_demographics.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomDemographicsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiCustomDemographics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_demographics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCustomDemographicsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomDemographicsIdQueryKey(
  params: Parameters<typeof client.api.custom_demographics>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_demographics/{id}', params, keyArgs] as const
}

export function getApiCustomDemographicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.custom_demographics>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomDemographicsIdQueryKey>
  >({
    queryKey: getApiCustomDemographicsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .custom_demographics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomDemographicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.custom_demographics>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomDemographicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_demographics>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomDemographicsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.custom_demographics>[0]) {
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
      const { data, error } = await client.api.custom_demographics(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiCustomDemographicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.custom_demographics>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCustomDemographicsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.custom_demographics>[0]) {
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
      const { data, error } = await client.api.custom_demographics(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiCustomDemographicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_demographics>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.custom_demographics>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiCustomDemographicsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiCustomInsurancePlanNamesQueryKey(
  options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_insurance_plan_names', keyArgs] as const
}

export function getApiCustomInsurancePlanNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomInsurancePlanNamesQueryKey>
  >({
    queryKey: getApiCustomInsurancePlanNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.custom_insurance_plan_names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomInsurancePlanNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.custom_insurance_plan_names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomInsurancePlanNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_insurance_plan_names.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomInsurancePlanNamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiCustomInsurancePlanNamesIdQueryKey(
  params: Parameters<typeof client.api.custom_insurance_plan_names>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_insurance_plan_names/{id}', params, keyArgs] as const
}

export function getApiCustomInsurancePlanNamesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.custom_insurance_plan_names>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomInsurancePlanNamesIdQueryKey>
  >({
    queryKey: getApiCustomInsurancePlanNamesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .custom_insurance_plan_names(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomInsurancePlanNamesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.custom_insurance_plan_names>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomInsurancePlanNamesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_insurance_plan_names>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiCustomInsurancePlanNamesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiCustomVitalsQueryKey(
  options?: Parameters<typeof client.api.custom_vitals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_vitals', keyArgs] as const
}

export function getApiCustomVitalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_vitals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_vitals.get>>['error'], null>,
>(options?: Parameters<typeof client.api.custom_vitals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.custom_vitals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomVitalsQueryKey>
  >({
    queryKey: getApiCustomVitalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.custom_vitals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomVitals<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.custom_vitals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.custom_vitals.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.custom_vitals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomVitalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.custom_vitals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomVitalsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiCustomVitalsIdQueryKey(
  params: Parameters<typeof client.api.custom_vitals>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/custom_vitals/{id}', params, keyArgs] as const
}

export function getApiCustomVitalsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.custom_vitals>[0],
  options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCustomVitalsIdQueryKey>
  >({
    queryKey: getApiCustomVitalsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .custom_vitals(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiCustomVitalsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.custom_vitals>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.custom_vitals>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCustomVitalsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.custom_vitals>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiCustomVitalsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiDoctorsQueryKey(options?: Parameters<typeof client.api.doctors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/doctors', keyArgs] as const
}

export function getApiDoctorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doctors.get>>['error'], null>,
>(options?: Parameters<typeof client.api.doctors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDoctorsQueryKey>
  >({
    queryKey: getApiDoctorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.doctors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDoctors<
  TData = Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.doctors.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.doctors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDoctorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.doctors.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDoctorsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiDoctorsIdQueryKey(
  params: Parameters<typeof client.api.doctors>[0],
  options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/doctors/{id}', params, keyArgs] as const
}

export function getApiDoctorsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.doctors>[0],
  options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDoctorsIdQueryKey>
  >({
    queryKey: getApiDoctorsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .doctors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDoctorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.doctors>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.doctors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDoctorsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.doctors>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDoctorsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiDocumentsQueryKey(options?: Parameters<typeof client.api.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents', keyArgs] as const
}

export function getApiDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.api.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentsQueryKey>
  >({
    queryKey: getApiDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.documents.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.documents.post>[0]
          options?: Parameters<typeof client.api.documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiDocumentsIdQueryKey(
  params: Parameters<typeof client.api.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents/{id}', params, keyArgs] as const
}

export function getApiDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDocumentsIdQueryKey>
  >({
    queryKey: getApiDocumentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.documents>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDocumentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.documents>[0]) {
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
      const { data, error } = await client.api.documents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiDocumentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.documents>[0]) {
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
      const { data, error } = await client.api.documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiDocumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.documents>[0]) {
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
      const { data, error } = await client.api.documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiDocumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiEligibilityChecksQueryKey(
  options?: Parameters<typeof client.api.eligibility_checks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eligibility_checks', keyArgs] as const
}

export function getApiEligibilityChecksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eligibility_checks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.eligibility_checks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.eligibility_checks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEligibilityChecksQueryKey>
  >({
    queryKey: getApiEligibilityChecksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.eligibility_checks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiEligibilityChecks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eligibility_checks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.eligibility_checks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEligibilityChecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.eligibility_checks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEligibilityChecksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiEligibilityChecksIdQueryKey(
  params: Parameters<typeof client.api.eligibility_checks>[0],
  options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eligibility_checks/{id}', params, keyArgs] as const
}

export function getApiEligibilityChecksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.eligibility_checks>[0],
  options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEligibilityChecksIdQueryKey>
  >({
    queryKey: getApiEligibilityChecksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .eligibility_checks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiEligibilityChecksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.eligibility_checks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.eligibility_checks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEligibilityChecksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.eligibility_checks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiEligibilityChecksIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiEobsQueryKey(options?: Parameters<typeof client.api.eobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eobs', keyArgs] as const
}

export function getApiEobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.eobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEobsQueryKey>
  >({
    queryKey: getApiEobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.eobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiEobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.eobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.eobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiEobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.eobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.eobs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.eobs.post>[0]
          options?: Parameters<typeof client.api.eobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiEobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiEobsIdQueryKey(
  params: Parameters<typeof client.api.eobs>[0],
  options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/eobs/{id}', params, keyArgs] as const
}

export function getApiEobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.eobs>[0],
  options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEobsIdQueryKey>
  >({
    queryKey: getApiEobsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .eobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiEobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.eobs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.eobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.eobs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiFeeSchedulesQueryKey(
  options?: Parameters<typeof client.api.fee_schedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fee_schedules', keyArgs] as const
}

export function getApiFeeSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.fee_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fee_schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.api.fee_schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.fee_schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeeSchedulesQueryKey>
  >({
    queryKey: getApiFeeSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.fee_schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFeeSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.fee_schedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.fee_schedules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.fee_schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeeSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.fee_schedules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeeSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiFeeSchedulesIdQueryKey(
  params: Parameters<typeof client.api.fee_schedules>[0],
  options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/fee_schedules/{id}', params, keyArgs] as const
}

export function getApiFeeSchedulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.fee_schedules>[0],
  options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeeSchedulesIdQueryKey>
  >({
    queryKey: getApiFeeSchedulesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .fee_schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiFeeSchedulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.fee_schedules>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.fee_schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiFeeSchedulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.fee_schedules>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeeSchedulesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiImplantableDevicesQueryKey(
  options?: Parameters<typeof client.api.implantable_devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/implantable_devices', keyArgs] as const
}

export function getApiImplantableDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.implantable_devices.get>>['error'], null>,
>(options?: Parameters<typeof client.api.implantable_devices.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiImplantableDevicesQueryKey>
  >({
    queryKey: getApiImplantableDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.implantable_devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiImplantableDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.implantable_devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.implantable_devices.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiImplantableDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.implantable_devices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiImplantableDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiImplantableDevicesIdQueryKey(
  params: Parameters<typeof client.api.implantable_devices>[0],
  options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/implantable_devices/{id}', params, keyArgs] as const
}

export function getApiImplantableDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.implantable_devices>[0],
  options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiImplantableDevicesIdQueryKey>
  >({
    queryKey: getApiImplantableDevicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .implantable_devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiImplantableDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.implantable_devices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.implantable_devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiImplantableDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.implantable_devices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiImplantableDevicesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiInsurancesQueryKey(options: Parameters<typeof client.api.insurances.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/insurances', keyArgs] as const
}

export function getApiInsurancesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.insurances.get>>['error'], null>,
>(options: Parameters<typeof client.api.insurances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInsurancesQueryKey>
  >({
    queryKey: getApiInsurancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.insurances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInsurances<
  TData = Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.insurances.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.insurances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiInsurancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.insurances.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiInsurancesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiInsurancesIdQueryKey(
  params: Parameters<typeof client.api.insurances>[0],
  options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/insurances/{id}', params, keyArgs] as const
}

export function getApiInsurancesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.insurances>[0],
  options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInsurancesIdQueryKey>
  >({
    queryKey: getApiInsurancesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .insurances(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInsurancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.insurances>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.insurances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInsurancesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.insurances>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiInsurancesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiInventoryCategoriesQueryKey(
  options?: Parameters<typeof client.api.inventory_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_categories', keyArgs] as const
}

export function getApiInventoryCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_categories.get>>['error'], null>,
>(options?: Parameters<typeof client.api.inventory_categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInventoryCategoriesQueryKey>
  >({
    queryKey: getApiInventoryCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.inventory_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInventoryCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.inventory_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInventoryCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.inventory_categories.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInventoryCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiInventoryCategoriesIdQueryKey(
  params: Parameters<typeof client.api.inventory_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_categories/{id}', params, keyArgs] as const
}

export function getApiInventoryCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.inventory_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInventoryCategoriesIdQueryKey>
  >({
    queryKey: getApiInventoryCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .inventory_categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInventoryCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.inventory_categories>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.inventory_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInventoryCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.inventory_categories>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiInventoryCategoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiInventoryVaccinesQueryKey(
  options?: Parameters<typeof client.api.inventory_vaccines.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_vaccines', keyArgs] as const
}

export function getApiInventoryVaccinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>['error'], null>,
>(options?: Parameters<typeof client.api.inventory_vaccines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiInventoryVaccinesQueryKey>
  >({
    queryKey: getApiInventoryVaccinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.inventory_vaccines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInventoryVaccines<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.inventory_vaccines.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInventoryVaccinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.inventory_vaccines.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiInventoryVaccinesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiInventoryVaccines<
  TError = Exclude<Awaited<ReturnType<typeof client.api.inventory_vaccines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiInventoryVaccinesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiInventoryVaccinesIdQueryKey(
  params: Parameters<typeof client.api.inventory_vaccines>[0],
  options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/inventory_vaccines/{id}', params, keyArgs] as const
}

export function getApiInventoryVaccinesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.inventory_vaccines>[0],
  options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiInventoryVaccinesIdQueryKey>
  >({
    queryKey: getApiInventoryVaccinesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .inventory_vaccines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiInventoryVaccinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.inventory_vaccines>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.inventory_vaccines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiInventoryVaccinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.inventory_vaccines>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiInventoryVaccinesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLabDocumentsQueryKey(
  options?: Parameters<typeof client.api.lab_documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_documents', keyArgs] as const
}

export function getApiLabDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lab_documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabDocumentsQueryKey>
  >({
    queryKey: getApiLabDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lab_documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabDocuments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_documents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_documents.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLabDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_documents.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.lab_documents.post>[0]
          options?: Parameters<typeof client.api.lab_documents.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLabDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabDocumentsIdQueryKey(
  params: Parameters<typeof client.api.lab_documents>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_documents/{id}', params, keyArgs] as const
}

export function getApiLabDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lab_documents>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabDocumentsIdQueryKey>
  >({
    queryKey: getApiLabDocumentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lab_documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabDocumentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lab_documents>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_documents>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabDocumentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.lab_documents>[0]) {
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
      const { data, error } = await client.api.lab_documents(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_documents>[0]) {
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
      const { data, error } = await client.api.lab_documents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_documents>[0]) {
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
      const { data, error } = await client.api.lab_documents(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLabDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_documents>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_documents>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLabDocumentsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabOrdersQueryKey(options?: Parameters<typeof client.api.lab_orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders', keyArgs] as const
}

export function getApiLabOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lab_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabOrdersQueryKey>
  >({
    queryKey: getApiLabOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lab_orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabOrders<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_orders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLabOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_orders.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.lab_orders.post>[0]
          options?: Parameters<typeof client.api.lab_orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLabOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabOrdersIdQueryKey(
  params: Parameters<typeof client.api.lab_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders/{id}', params, keyArgs] as const
}

export function getApiLabOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lab_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabOrdersIdQueryKey>
  >({
    queryKey: getApiLabOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lab_orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lab_orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_orders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.lab_orders>[0]) {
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
      const { data, error } = await client.api.lab_orders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_orders>[0]) {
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
      const { data, error } = await client.api.lab_orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_orders>[0]) {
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
      const { data, error } = await client.api.lab_orders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLabOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLabOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabOrdersSummaryQueryKey(
  options?: Parameters<typeof client.api.lab_orders_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders_summary', keyArgs] as const
}

export function getApiLabOrdersSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lab_orders_summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabOrdersSummaryQueryKey>
  >({
    queryKey: getApiLabOrdersSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lab_orders_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabOrdersSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.lab_orders_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabOrdersSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_orders_summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabOrdersSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiLabOrdersSummaryIdQueryKey(
  params: Parameters<typeof client.api.lab_orders_summary>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_orders_summary/{id}', params, keyArgs] as const
}

export function getApiLabOrdersSummaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lab_orders_summary>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabOrdersSummaryIdQueryKey>
  >({
    queryKey: getApiLabOrdersSummaryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lab_orders_summary(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabOrdersSummaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lab_orders_summary>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lab_orders_summary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabOrdersSummaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_orders_summary>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiLabOrdersSummaryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiLabResultsQueryKey(
  options?: Parameters<typeof client.api.lab_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_results', keyArgs] as const
}

export function getApiLabResultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lab_results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabResultsQueryKey>
  >({
    queryKey: getApiLabResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lab_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabResults<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_results.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_results.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabResultsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLabResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_results.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.lab_results.post>[0]
          options?: Parameters<typeof client.api.lab_results.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLabResultsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabResultsIdQueryKey(
  params: Parameters<typeof client.api.lab_results>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_results/{id}', params, keyArgs] as const
}

export function getApiLabResultsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lab_results>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabResultsIdQueryKey>
  >({
    queryKey: getApiLabResultsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lab_results(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lab_results>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_results>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabResultsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.lab_results>[0]) {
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
      const { data, error } = await client.api.lab_results(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLabResultsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_results>[0]) {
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
      const { data, error } = await client.api.lab_results(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLabResultsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_results>[0]) {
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
      const { data, error } = await client.api.lab_results(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLabResultsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabTestsQueryKey(options?: Parameters<typeof client.api.lab_tests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_tests', keyArgs] as const
}

export function getApiLabTestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lab_tests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabTestsQueryKey>
  >({
    queryKey: getApiLabTestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lab_tests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabTests<
  TData = Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_tests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lab_tests.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabTestsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLabTests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.lab_tests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.lab_tests.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.lab_tests.post>[0]
          options?: Parameters<typeof client.api.lab_tests.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLabTestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLabTestsIdQueryKey(
  params: Parameters<typeof client.api.lab_tests>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/lab_tests/{id}', params, keyArgs] as const
}

export function getApiLabTestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.lab_tests>[0],
  options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLabTestsIdQueryKey>
  >({
    queryKey: getApiLabTestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .lab_tests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLabTestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.lab_tests>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLabTestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.lab_tests>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLabTestsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.lab_tests>[0]) {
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
      const { data, error } = await client.api.lab_tests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_tests>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLabTestsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_tests>[0]) {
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
      const { data, error } = await client.api.lab_tests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_tests>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLabTestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.lab_tests>[0]) {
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
      const { data, error } = await client.api.lab_tests(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLabTestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.lab_tests>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.lab_tests>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLabTestsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLineItemsQueryKey(options?: Parameters<typeof client.api.line_items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/line_items', keyArgs] as const
}

export function getApiLineItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.get>>['error'], null>,
>(options?: Parameters<typeof client.api.line_items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLineItemsQueryKey>
  >({
    queryKey: getApiLineItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.line_items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLineItems<
  TData = Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.line_items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLineItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.line_items.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLineItemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiLineItems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.line_items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.line_items.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.line_items.post>[0]
          options?: Parameters<typeof client.api.line_items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiLineItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiLineItemsIdQueryKey(
  params: Parameters<typeof client.api.line_items>[0],
  options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/line_items/{id}', params, keyArgs] as const
}

export function getApiLineItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.line_items>[0],
  options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLineItemsIdQueryKey>
  >({
    queryKey: getApiLineItemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .line_items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiLineItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.line_items>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.line_items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLineItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.line_items>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLineItemsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.line_items>[0]) {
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
      const { data, error } = await client.api.line_items(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.line_items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiLineItemsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.line_items>[0]) {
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
      const { data, error } = await client.api.line_items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.line_items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiLineItemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.line_items>[0]) {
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
      const { data, error } = await client.api.line_items(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.line_items>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.line_items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiLineItemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMedicationsQueryKey(
  options?: Parameters<typeof client.api.medications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/medications', keyArgs] as const
}

export function getApiMedicationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.get>>['error'], null>,
>(options?: Parameters<typeof client.api.medications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMedicationsQueryKey>
  >({
    queryKey: getApiMedicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.medications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMedications<
  TData = Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.medications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMedicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.medications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMedicationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiMedications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.medications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.medications.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.medications.post>[0]
          options?: Parameters<typeof client.api.medications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMedicationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMedicationsIdQueryKey(
  params: Parameters<typeof client.api.medications>[0],
  options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/medications/{id}', params, keyArgs] as const
}

export function getApiMedicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.medications>[0],
  options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMedicationsIdQueryKey>
  >({
    queryKey: getApiMedicationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .medications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMedicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.medications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.medications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMedicationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.medications>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMedicationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.medications>[0]) {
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
      const { data, error } = await client.api.medications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMedicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.medications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMedicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.medications>[0]) {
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
      const { data, error } = await client.api.medications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiMedicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.medications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.medications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiMedicationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.medications>[0]) {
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
        .medications(params)
        .append_to_pharmacy_note.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiMedicationsIdAppendToPharmacyNote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.medications>['append_to_pharmacy_note']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.medications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiMedicationsIdAppendToPharmacyNoteMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMessagesQueryKey(options?: Parameters<typeof client.api.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/messages', keyArgs] as const
}

export function getApiMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessagesQueryKey>
  >({
    queryKey: getApiMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMessages<
  TData = Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.messages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.messages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.messages.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.messages.post>[0]
          options?: Parameters<typeof client.api.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiMessagesIdQueryKey(
  params: Parameters<typeof client.api.messages>[0],
  options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/messages/{id}', params, keyArgs] as const
}

export function getApiMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.messages>[0],
  options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiMessagesIdQueryKey>
  >({
    queryKey: getApiMessagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.messages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.messages>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMessagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.messages>[0]) {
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
      const { data, error } = await client.api.messages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiMessagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.messages>[0]) {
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
      const { data, error } = await client.api.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiMessagesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.messages>[0]) {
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
      const { data, error } = await client.api.messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiMessagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiOfficesQueryKey(options?: Parameters<typeof client.api.offices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/offices', keyArgs] as const
}

export function getApiOfficesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.offices.get>>['error'], null>,
>(options?: Parameters<typeof client.api.offices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiOfficesQueryKey>
  >({
    queryKey: getApiOfficesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.offices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOffices<
  TData = Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.offices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.offices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiOfficesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.offices.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOfficesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiOfficesIdQueryKey(
  params: Parameters<typeof client.api.offices>[0],
  options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/offices/{id}', params, keyArgs] as const
}

export function getApiOfficesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.offices>[0],
  options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiOfficesIdQueryKey>
  >({
    queryKey: getApiOfficesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .offices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiOfficesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.offices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.offices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiOfficesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.offices>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiOfficesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.offices>[0]) {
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
      const { data, error } = await client.api.offices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiOfficesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.offices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiOfficesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.offices>[0]) {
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
      const { data, error } = await client.api.offices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiOfficesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.offices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiOfficesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.offices>[0]) {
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
      const { data, error } = await client.api.offices(params).add_exam_room.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiOfficesIdAddExamRoom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.offices>['add_exam_room']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.offices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiOfficesIdAddExamRoomMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientCommunicationsQueryKey(
  options?: Parameters<typeof client.api.patient_communications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_communications', keyArgs] as const
}

export function getApiPatientCommunicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patient_communications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_communications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientCommunicationsQueryKey>
  >({
    queryKey: getApiPatientCommunicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_communications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientCommunications<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_communications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientCommunicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_communications.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientCommunicationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientCommunications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_communications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientCommunicationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientCommunicationsIdQueryKey(
  params: Parameters<typeof client.api.patient_communications>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_communications/{id}', params, keyArgs] as const
}

export function getApiPatientCommunicationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_communications>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientCommunicationsIdQueryKey>
  >({
    queryKey: getApiPatientCommunicationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_communications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientCommunicationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_communications>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientCommunicationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_communications>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientCommunicationsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_communications>[0]) {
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
      const { data, error } = await client.api.patient_communications(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientCommunicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_communications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientCommunicationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_communications>[0]) {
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
      const { data, error } = await client.api.patient_communications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientCommunicationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_communications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_communications>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientCommunicationsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientFlagTypesQueryKey(
  options?: Parameters<typeof client.api.patient_flag_types.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_flag_types', keyArgs] as const
}

export function getApiPatientFlagTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_flag_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patient_flag_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientFlagTypesQueryKey>
  >({
    queryKey: getApiPatientFlagTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_flag_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientFlagTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_flag_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientFlagTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_flag_types.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientFlagTypesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientFlagTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_flag_types.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientFlagTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientFlagTypesIdQueryKey(
  params: Parameters<typeof client.api.patient_flag_types>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_flag_types/{id}', params, keyArgs] as const
}

export function getApiPatientFlagTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_flag_types>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientFlagTypesIdQueryKey>
  >({
    queryKey: getApiPatientFlagTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_flag_types(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientFlagTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_flag_types>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientFlagTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_flag_types>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientFlagTypesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_flag_types>[0]) {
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
      const { data, error } = await client.api.patient_flag_types(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientFlagTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_flag_types>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientFlagTypesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_flag_types>[0]) {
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
      const { data, error } = await client.api.patient_flag_types(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientFlagTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_flag_types>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_flag_types>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientFlagTypesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientInterventionsQueryKey(
  options?: Parameters<typeof client.api.patient_interventions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_interventions', keyArgs] as const
}

export function getApiPatientInterventionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_interventions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_interventions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientInterventionsQueryKey>
  >({
    queryKey: getApiPatientInterventionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_interventions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientInterventions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_interventions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_interventions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientInterventionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_interventions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientInterventionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientInterventions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_interventions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientInterventionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientInterventionsIdQueryKey(
  params: Parameters<typeof client.api.patient_interventions>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_interventions/{id}', params, keyArgs] as const
}

export function getApiPatientInterventionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_interventions>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientInterventionsIdQueryKey>
  >({
    queryKey: getApiPatientInterventionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_interventions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientInterventionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_interventions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientInterventionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_interventions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientInterventionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_interventions>[0]) {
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
      const { data, error } = await client.api.patient_interventions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientInterventionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_interventions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientInterventionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_interventions>[0]) {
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
      const { data, error } = await client.api.patient_interventions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientInterventionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_interventions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_interventions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientInterventionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientLabResultsQueryKey(
  options?: Parameters<typeof client.api.patient_lab_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_lab_results', keyArgs] as const
}

export function getApiPatientLabResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_lab_results.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientLabResultsQueryKey>
  >({
    queryKey: getApiPatientLabResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_lab_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientLabResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_lab_results.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientLabResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_lab_results.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientLabResultsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientLabResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_lab_results.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientLabResultsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientLabResultsIdQueryKey(
  params: Parameters<typeof client.api.patient_lab_results>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_lab_results/{id}', params, keyArgs] as const
}

export function getApiPatientLabResultsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_lab_results>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientLabResultsIdQueryKey>
  >({
    queryKey: getApiPatientLabResultsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_lab_results(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientLabResultsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_lab_results>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientLabResultsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_lab_results>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientLabResultsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_lab_results>[0]) {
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
      const { data, error } = await client.api.patient_lab_results(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientLabResultsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_lab_results>[0]) {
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
      const { data, error } = await client.api.patient_lab_results(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPatientLabResultsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_lab_results>[0]) {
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
      const { data, error } = await client.api.patient_lab_results(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientLabResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_lab_results>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_lab_results>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientLabResultsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientMessagesQueryKey(
  options?: Parameters<typeof client.api.patient_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_messages', keyArgs] as const
}

export function getApiPatientMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patient_messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientMessagesQueryKey>
  >({
    queryKey: getApiPatientMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_messages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientMessagesIdQueryKey(
  params: Parameters<typeof client.api.patient_messages>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_messages/{id}', params, keyArgs] as const
}

export function getApiPatientMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_messages>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientMessagesIdQueryKey>
  >({
    queryKey: getApiPatientMessagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_messages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_messages>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientMessagesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_messages>[0]) {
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
      const { data, error } = await client.api.patient_messages(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientMessagesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_messages>[0]) {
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
      const { data, error } = await client.api.patient_messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientMessagesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientPaymentLogQueryKey(
  options?: Parameters<typeof client.api.patient_payment_log.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payment_log', keyArgs] as const
}

export function getApiPatientPaymentLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payment_log.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_payment_log.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPaymentLogQueryKey>
  >({
    queryKey: getApiPatientPaymentLogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_payment_log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPaymentLog<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payment_log.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_payment_log.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPaymentLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_payment_log.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientPaymentLogQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPatientPaymentLogIdQueryKey(
  params: Parameters<typeof client.api.patient_payment_log>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payment_log/{id}', params, keyArgs] as const
}

export function getApiPatientPaymentLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_payment_log>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPaymentLogIdQueryKey>
  >({
    queryKey: getApiPatientPaymentLogIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_payment_log(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPaymentLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_payment_log>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_payment_log>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPaymentLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_payment_log>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientPaymentLogIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPatientPaymentsQueryKey(
  options?: Parameters<typeof client.api.patient_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payments', keyArgs] as const
}

export function getApiPatientPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patient_payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patient_payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPaymentsQueryKey>
  >({
    queryKey: getApiPatientPaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPayments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_payments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_payments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_payments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientPaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patient_payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientPaymentsIdQueryKey(
  params: Parameters<typeof client.api.patient_payments>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_payments/{id}', params, keyArgs] as const
}

export function getApiPatientPaymentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_payments>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPaymentsIdQueryKey>
  >({
    queryKey: getApiPatientPaymentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPaymentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_payments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientPaymentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPatientPhysicalExamsQueryKey(
  options?: Parameters<typeof client.api.patient_physical_exams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_physical_exams', keyArgs] as const
}

export function getApiPatientPhysicalExamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patient_physical_exams.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPhysicalExamsQueryKey>
  >({
    queryKey: getApiPatientPhysicalExamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_physical_exams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPhysicalExams<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_physical_exams.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPhysicalExamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_physical_exams.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientPhysicalExamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientPhysicalExams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_physical_exams.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientPhysicalExamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientPhysicalExamsIdQueryKey(
  params: Parameters<typeof client.api.patient_physical_exams>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_physical_exams/{id}', params, keyArgs] as const
}

export function getApiPatientPhysicalExamsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_physical_exams>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientPhysicalExamsIdQueryKey>
  >({
    queryKey: getApiPatientPhysicalExamsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_physical_exams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientPhysicalExamsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_physical_exams>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientPhysicalExamsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_physical_exams>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientPhysicalExamsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_physical_exams>[0]) {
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
      const { data, error } = await client.api.patient_physical_exams(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientPhysicalExamsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_physical_exams>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientPhysicalExamsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_physical_exams>[0]) {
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
      const { data, error } = await client.api.patient_physical_exams(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientPhysicalExamsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_physical_exams>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_physical_exams>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientPhysicalExamsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientRiskAssessmentsQueryKey(
  options?: Parameters<typeof client.api.patient_risk_assessments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_risk_assessments', keyArgs] as const
}

export function getApiPatientRiskAssessmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patient_risk_assessments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientRiskAssessmentsQueryKey>
  >({
    queryKey: getApiPatientRiskAssessmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_risk_assessments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientRiskAssessments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_risk_assessments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientRiskAssessmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_risk_assessments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientRiskAssessmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientRiskAssessments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_risk_assessments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientRiskAssessmentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientRiskAssessmentsIdQueryKey(
  params: Parameters<typeof client.api.patient_risk_assessments>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_risk_assessments/{id}', params, keyArgs] as const
}

export function getApiPatientRiskAssessmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_risk_assessments>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientRiskAssessmentsIdQueryKey>
  >({
    queryKey: getApiPatientRiskAssessmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_risk_assessments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientRiskAssessmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_risk_assessments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientRiskAssessmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_risk_assessments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientRiskAssessmentsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_risk_assessments>[0]) {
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
      const { data, error } = await client.api.patient_risk_assessments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientRiskAssessmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_risk_assessments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientRiskAssessmentsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_risk_assessments>[0]) {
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
      const { data, error } = await client.api.patient_risk_assessments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientRiskAssessmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_risk_assessments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_risk_assessments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientRiskAssessmentsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientVaccineRecordsQueryKey(
  options?: Parameters<typeof client.api.patient_vaccine_records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_vaccine_records', keyArgs] as const
}

export function getApiPatientVaccineRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.patient_vaccine_records.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientVaccineRecordsQueryKey>
  >({
    queryKey: getApiPatientVaccineRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patient_vaccine_records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientVaccineRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patient_vaccine_records.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientVaccineRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patient_vaccine_records.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientVaccineRecordsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientVaccineRecords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.patient_vaccine_records.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientVaccineRecordsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientVaccineRecordsIdQueryKey(
  params: Parameters<typeof client.api.patient_vaccine_records>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patient_vaccine_records/{id}', params, keyArgs] as const
}

export function getApiPatientVaccineRecordsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patient_vaccine_records>[0],
  options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientVaccineRecordsIdQueryKey>
  >({
    queryKey: getApiPatientVaccineRecordsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patient_vaccine_records(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientVaccineRecordsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patient_vaccine_records>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientVaccineRecordsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patient_vaccine_records>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientVaccineRecordsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patient_vaccine_records>[0]) {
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
      const { data, error } = await client.api.patient_vaccine_records(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientVaccineRecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_vaccine_records>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientVaccineRecordsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patient_vaccine_records>[0]) {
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
      const { data, error } = await client.api.patient_vaccine_records(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientVaccineRecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patient_vaccine_records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patient_vaccine_records>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientVaccineRecordsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientsQueryKey(options?: Parameters<typeof client.api.patients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients', keyArgs] as const
}

export function getApiPatientsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsQueryKey>
  >({
    queryKey: getApiPatientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatients<
  TData = Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.patients.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patients.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.patients.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.patients.post>[0]
          options?: Parameters<typeof client.api.patients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientsIdQueryKey(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}', params, keyArgs] as const
}

export function getApiPatientsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsIdQueryKey>
  >({
    queryKey: getApiPatientsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.patients>[0]) {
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
      const { data, error } = await client.api.patients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patients>[0]) {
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
      const { data, error } = await client.api.patients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPatientsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patients>[0]) {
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
      const { data, error } = await client.api.patients(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientsIdCcdaQueryKey(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/ccda', params, keyArgs] as const
}

export function getApiPatientsIdCcdaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsIdCcdaQueryKey>
  >({
    queryKey: getApiPatientsIdCcdaQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patients(params)
        .ccda.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsIdCcda<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients>['ccda']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsIdCcdaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['ccda']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientsIdCcdaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiPatientsIdOnpatientAccessQueryKey(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/onpatient_access', params, keyArgs] as const
}

export function getApiPatientsIdOnpatientAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsIdOnpatientAccessQueryKey>
  >({
    queryKey: getApiPatientsIdOnpatientAccessQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patients(params)
        .onpatient_access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsIdOnpatientAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsIdOnpatientAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientsIdOnpatientAccessQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patients>[0]) {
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
      const { data, error } = await client.api.patients(params).onpatient_access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostApiPatientsIdOnpatientAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientsIdOnpatientAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patients>[0]) {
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
        .patients(params)
        .onpatient_access.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPatientsIdOnpatientAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.patients>['onpatient_access']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.patients>['onpatient_access']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPatientsIdOnpatientAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientsIdQrda1QueryKey(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients/{id}/qrda1', params, keyArgs] as const
}

export function getApiPatientsIdQrda1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patients>[0],
  options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsIdQrda1QueryKey>
  >({
    queryKey: getApiPatientsIdQrda1QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patients(params)
        .qrda1.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsIdQrda1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patients>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients>['qrda1']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsIdQrda1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients>['qrda1']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientsIdQrda1QueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiPatientsSummaryQueryKey(
  options?: Parameters<typeof client.api.patients_summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients_summary', keyArgs] as const
}

export function getApiPatientsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patients_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.patients_summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.patients_summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsSummaryQueryKey>
  >({
    queryKey: getApiPatientsSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.patients_summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.patients_summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.patients_summary.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.patients_summary.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPatientsSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiPatientsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.api.patients_summary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiPatientsSummaryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPatientsSummaryIdQueryKey(
  params: Parameters<typeof client.api.patients_summary>[0],
  options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/patients_summary/{id}', params, keyArgs] as const
}

export function getApiPatientsSummaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.patients_summary>[0],
  options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPatientsSummaryIdQueryKey>
  >({
    queryKey: getApiPatientsSummaryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .patients_summary(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPatientsSummaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.patients_summary>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPatientsSummaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.patients_summary>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPatientsSummaryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.patients_summary>[0]) {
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
      const { data, error } = await client.api.patients_summary(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients_summary>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patients_summary>[0]) {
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
      const { data, error } = await client.api.patients_summary(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients_summary>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.patients_summary>[0]) {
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
      const { data, error } = await client.api.patients_summary(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiPatientsSummaryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.patients_summary>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.patients_summary>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiPatientsSummaryIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiPrescriptionMessagesQueryKey(
  options?: Parameters<typeof client.api.prescription_messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prescription_messages', keyArgs] as const
}

export function getApiPrescriptionMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prescription_messages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prescription_messages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrescriptionMessagesQueryKey>
  >({
    queryKey: getApiPrescriptionMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prescription_messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrescriptionMessages<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prescription_messages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.prescription_messages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrescriptionMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prescription_messages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPrescriptionMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiPrescriptionMessagesIdQueryKey(
  params: Parameters<typeof client.api.prescription_messages>[0],
  options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/prescription_messages/{id}', params, keyArgs] as const
}

export function getApiPrescriptionMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.prescription_messages>[0],
  options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPrescriptionMessagesIdQueryKey>
  >({
    queryKey: getApiPrescriptionMessagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .prescription_messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiPrescriptionMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.prescription_messages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.prescription_messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPrescriptionMessagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.prescription_messages>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPrescriptionMessagesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getApiProblemsQueryKey(options?: Parameters<typeof client.api.problems.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/problems', keyArgs] as const
}

export function getApiProblemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.get>>['error'], null>,
>(options?: Parameters<typeof client.api.problems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProblemsQueryKey>
  >({
    queryKey: getApiProblemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.problems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiProblems<
  TData = Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.problems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProblemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.problems.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProblemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiProblems<
  TError = Exclude<Awaited<ReturnType<typeof client.api.problems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.problems.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.problems.post>[0]
          options?: Parameters<typeof client.api.problems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiProblemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiProblemsIdQueryKey(
  params: Parameters<typeof client.api.problems>[0],
  options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/problems/{id}', params, keyArgs] as const
}

export function getApiProblemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.problems>[0],
  options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProblemsIdQueryKey>
  >({
    queryKey: getApiProblemsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .problems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiProblemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.problems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.problems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProblemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.problems>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProblemsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.problems>[0]) {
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
      const { data, error } = await client.api.problems(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.problems>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiProblemsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.problems>[0]) {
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
      const { data, error } = await client.api.problems(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiProblemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.problems>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.problems>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiProblemsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiProceduresQueryKey(
  options?: Parameters<typeof client.api.procedures.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/procedures', keyArgs] as const
}

export function getApiProceduresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.procedures.get>>['error'], null>,
>(options?: Parameters<typeof client.api.procedures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiProceduresQueryKey>
  >({
    queryKey: getApiProceduresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.procedures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiProcedures<
  TData = Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.procedures.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.procedures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiProceduresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.procedures.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProceduresQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiProceduresIdQueryKey(
  params: Parameters<typeof client.api.procedures>[0],
  options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/procedures/{id}', params, keyArgs] as const
}

export function getApiProceduresIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.procedures>[0],
  options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiProceduresIdQueryKey>
  >({
    queryKey: getApiProceduresIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .procedures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiProceduresId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.procedures>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.procedures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiProceduresIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.procedures>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiProceduresIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiReminderProfilesQueryKey(
  options?: Parameters<typeof client.api.reminder_profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/reminder_profiles', keyArgs] as const
}

export function getApiReminderProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.reminder_profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.reminder_profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReminderProfilesQueryKey>
  >({
    queryKey: getApiReminderProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.reminder_profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiReminderProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.reminder_profiles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReminderProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.reminder_profiles.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiReminderProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiReminderProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.reminder_profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiReminderProfilesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiReminderProfilesIdQueryKey(
  params: Parameters<typeof client.api.reminder_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/reminder_profiles/{id}', params, keyArgs] as const
}

export function getApiReminderProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.reminder_profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReminderProfilesIdQueryKey>
  >({
    queryKey: getApiReminderProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .reminder_profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiReminderProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.reminder_profiles>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReminderProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.reminder_profiles>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiReminderProfilesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.reminder_profiles>[0]) {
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
      const { data, error } = await client.api.reminder_profiles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.reminder_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.reminder_profiles>[0]) {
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
      const { data, error } = await client.api.reminder_profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.reminder_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.reminder_profiles>[0]) {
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
      const { data, error } = await client.api.reminder_profiles(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiReminderProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.reminder_profiles>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.reminder_profiles>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiReminderProfilesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSublabsQueryKey(options?: Parameters<typeof client.api.sublabs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/sublabs', keyArgs] as const
}

export function getApiSublabsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.sublabs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSublabsQueryKey>
  >({
    queryKey: getApiSublabsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.sublabs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSublabs<
  TData = Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.sublabs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSublabsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.sublabs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSublabsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiSublabs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.sublabs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.sublabs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.sublabs.post>[0]
          options?: Parameters<typeof client.api.sublabs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiSublabsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiSublabsIdQueryKey(params: Parameters<typeof client.api.sublabs>[0]) {
  return ['api', '/api/sublabs/{id}', params] as const
}

export function getApiSublabsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.sublabs>[0],
  options?: Parameters<ReturnType<typeof client.api.sublabs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSublabsIdQueryKey>
  >({
    queryKey: getApiSublabsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .sublabs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiSublabsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.sublabs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSublabsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.sublabs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSublabsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.sublabs>[0]) {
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
      const { data, error } = await client.api.sublabs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.sublabs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiSublabsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.sublabs>[0]) {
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
      const { data, error } = await client.api.sublabs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.sublabs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiSublabsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.sublabs>[0]) {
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
      const { data, error } = await client.api.sublabs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiSublabsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.sublabs>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.sublabs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiSublabsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskCategoriesQueryKey(
  options?: Parameters<typeof client.api.task_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_categories', keyArgs] as const
}

export function getApiTaskCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.get>>['error'], null>,
>(options?: Parameters<typeof client.api.task_categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskCategoriesQueryKey>
  >({
    queryKey: getApiTaskCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.task_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.task_categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_categories.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiTaskCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_categories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTaskCategoriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskCategoriesIdQueryKey(
  params: Parameters<typeof client.api.task_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_categories/{id}', params, keyArgs] as const
}

export function getApiTaskCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.task_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskCategoriesIdQueryKey>
  >({
    queryKey: getApiTaskCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .task_categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.task_categories>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_categories>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTaskCategoriesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.task_categories>[0]) {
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
      const { data, error } = await client.api.task_categories(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTaskCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_categories>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTaskCategoriesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.task_categories>[0]) {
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
      const { data, error } = await client.api.task_categories(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiTaskCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_categories>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_categories>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiTaskCategoriesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskNotesQueryKey(options?: Parameters<typeof client.api.task_notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_notes', keyArgs] as const
}

export function getApiTaskNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.task_notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskNotesQueryKey>
  >({
    queryKey: getApiTaskNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.task_notes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskNotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.task_notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_notes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskNotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiTaskNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.task_notes.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.task_notes.post>[0]
          options?: Parameters<typeof client.api.task_notes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTaskNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskNotesIdQueryKey(
  params: Parameters<typeof client.api.task_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_notes/{id}', params, keyArgs] as const
}

export function getApiTaskNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.task_notes>[0],
  options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskNotesIdQueryKey>
  >({
    queryKey: getApiTaskNotesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .task_notes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.task_notes>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_notes>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskNotesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.task_notes>[0]) {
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
      const { data, error } = await client.api.task_notes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTaskNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_notes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTaskNotesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.task_notes>[0]) {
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
      const { data, error } = await client.api.task_notes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiTaskNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_notes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiTaskNotesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskStatusesQueryKey(
  options?: Parameters<typeof client.api.task_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_statuses', keyArgs] as const
}

export function getApiTaskStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.get>>['error'], null>,
>(options?: Parameters<typeof client.api.task_statuses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_statuses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskStatusesQueryKey>
  >({
    queryKey: getApiTaskStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.task_statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.task_statuses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_statuses.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskStatusesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiTaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.task_statuses.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.task_statuses.post>[0]
          options?: Parameters<typeof client.api.task_statuses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTaskStatusesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskStatusesIdQueryKey(
  params: Parameters<typeof client.api.task_statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_statuses/{id}', params, keyArgs] as const
}

export function getApiTaskStatusesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.task_statuses>[0],
  options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskStatusesIdQueryKey>
  >({
    queryKey: getApiTaskStatusesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .task_statuses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskStatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.task_statuses>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskStatusesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_statuses>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskStatusesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.api.task_statuses>[0]) {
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
      const { data, error } = await client.api.task_statuses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_statuses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTaskStatusesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.task_statuses>[0]) {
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
      const { data, error } = await client.api.task_statuses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiTaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_statuses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_statuses>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiTaskStatusesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskTemplatesQueryKey(
  options?: Parameters<typeof client.api.task_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_templates', keyArgs] as const
}

export function getApiTaskTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.task_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.task_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskTemplatesQueryKey>
  >({
    queryKey: getApiTaskTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.task_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.task_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.task_templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.task_templates.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTaskTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiTaskTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.task_templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTaskTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTaskTemplatesIdQueryKey(
  params: Parameters<typeof client.api.task_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/task_templates/{id}', params, keyArgs] as const
}

export function getApiTaskTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.task_templates>[0],
  options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTaskTemplatesIdQueryKey>
  >({
    queryKey: getApiTaskTemplatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .task_templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTaskTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.task_templates>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTaskTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.task_templates>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiTaskTemplatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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
>(params: Parameters<typeof client.api.task_templates>[0]) {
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
      const { data, error } = await client.api.task_templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTaskTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTaskTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.task_templates>[0]) {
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
      const { data, error } = await client.api.task_templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiTaskTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.task_templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.task_templates>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiTaskTemplatesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksQueryKey>
  >({
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostApiTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.tasks.post>[0]
          options?: Parameters<typeof client.api.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiTasksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTasksIdQueryKey(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks/{id}', params, keyArgs] as const
}

export function getApiTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksIdQueryKey>
  >({
    queryKey: getApiTasksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutApiTasksIdMutationKey() {
  return ['api', '/api/tasks/{id}', 'PUT'] as const
}

export function getPutApiTasksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tasks>[0]) {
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
      const { data, error } = await client.api.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutApiTasksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiTasksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
>(params: Parameters<typeof client.api.tasks>[0]) {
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
      const { data, error } = await client.api.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchApiTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiTasksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getApiTransactionsQueryKey(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions', keyArgs] as const
}

export function getApiTransactionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.transactions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionsQueryKey>
  >({
    queryKey: getApiTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.transactions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTransactions<
  TData = Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.transactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiTransactionsIdQueryKey(
  params: Parameters<typeof client.api.transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions/{id}', params, keyArgs] as const
}

export function getApiTransactionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTransactionsIdQueryKey>
  >({
    queryKey: getApiTransactionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .transactions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.transactions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTransactionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTransactionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiUserGroupsQueryKey(
  options?: Parameters<typeof client.api.user_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user_groups', keyArgs] as const
}

export function getApiUserGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user_groups.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user_groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserGroupsQueryKey>
  >({
    queryKey: getApiUserGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user_groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUserGroups<
  TData = Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user_groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.user_groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user_groups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiUserGroupsIdQueryKey(
  params: Parameters<typeof client.api.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/user_groups/{id}', params, keyArgs] as const
}

export function getApiUserGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.user_groups>[0],
  options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserGroupsIdQueryKey>
  >({
    queryKey: getApiUserGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .user_groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUserGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.user_groups>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.user_groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUserGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.user_groups>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getApiUsersIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', params, keyArgs] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
