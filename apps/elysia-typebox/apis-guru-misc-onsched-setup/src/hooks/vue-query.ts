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

export function getSetupKey() {
  return ['setup'] as const
}

export function getSetupV1AppointmentsQueryKey(
  options?: Parameters<typeof client.setup.v1.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/appointments', keyArgs] as const
}

export function getSetupV1AppointmentsQueryOptions(
  options?: Parameters<typeof client.setup.v1.appointments.get>[0],
) {
  return {
    queryKey: getSetupV1AppointmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.appointments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Appointments<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.appointments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.appointments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.appointments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.appointments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1AppointmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.appointments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1AppointmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.appointments.get({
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

export function getSetupV1AppointmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.appointments>[0]>,
) {
  return ['setup', '/setup/v1/appointments/{id}', toValue(params)] as const
}

export function getSetupV1AppointmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.appointments>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.appointments>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1AppointmentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .appointments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1AppointmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.appointments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1AppointmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.appointments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1AppointmentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .appointments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1AppointmentsIdReassignResourceResourceIdMutationKey() {
  return ['setup', '/setup/v1/appointments/{id}/reassign/resource/{resourceId}', 'PUT'] as const
}

export function getPutSetupV1AppointmentsIdReassignResourceResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.appointments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1AppointmentsIdReassignResourceResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .appointments(toValue(params))
        .reassign.resource(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1AppointmentsIdReassignResourceResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.appointments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']
              >['put']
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
  const mutationDefaults = getPutSetupV1AppointmentsIdReassignResourceResourceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1BusinessusersQueryKey(
  options?: Parameters<typeof client.setup.v1.businessusers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers', keyArgs] as const
}

export function getSetupV1BusinessusersQueryOptions(
  options?: Parameters<typeof client.setup.v1.businessusers.get>[0],
) {
  return {
    queryKey: getSetupV1BusinessusersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.businessusers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Businessusers<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1BusinessusersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.businessusers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1BusinessusersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.businessusers.get({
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

export function getPostSetupV1BusinessusersMutationKey() {
  return ['setup', '/setup/v1/businessusers', 'POST'] as const
}

export function getPostSetupV1BusinessusersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.businessusers.post>[0]
      options?: Parameters<typeof client.setup.v1.businessusers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1BusinessusersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.businessusers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Businessusers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.businessusers.post>[0]
            options?: Parameters<typeof client.setup.v1.businessusers.post>[1]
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
  const mutationDefaults = getPostSetupV1BusinessusersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1BusinessusersPermissionsQueryKey(
  options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers/permissions', keyArgs] as const
}

export function getSetupV1BusinessusersPermissionsQueryOptions(
  options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0],
) {
  return {
    queryKey: getSetupV1BusinessusersPermissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.businessusers.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1BusinessusersPermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1BusinessusersPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1BusinessusersPermissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.businessusers.permissions.get({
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

export function getSetupV1BusinessusersEmailCompaniesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers/{email}/companies', toValue(params), keyArgs] as const
}

export function getSetupV1BusinessusersEmailCompaniesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1BusinessusersEmailCompaniesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .businessusers(toValue(params))
        .companies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1BusinessusersEmailCompanies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1BusinessusersEmailCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSetupV1BusinessusersEmailCompaniesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .businessusers(toValue(params))
          .companies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1BusinessusersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
) {
  return ['setup', '/setup/v1/businessusers/{id}', toValue(params)] as const
}

export function getSetupV1BusinessusersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1BusinessusersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .businessusers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1BusinessusersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1BusinessusersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1BusinessusersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .businessusers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1BusinessusersIdMutationKey() {
  return ['setup', '/setup/v1/businessusers/{id}', 'PUT'] as const
}

export function getPutSetupV1BusinessusersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1BusinessusersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .businessusers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[1]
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
  const mutationDefaults = getPutSetupV1BusinessusersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1BusinessusersIdMutationKey() {
  return ['setup', '/setup/v1/businessusers/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1BusinessusersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1BusinessusersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .businessusers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.businessusers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1BusinessusersIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1CalendarsQueryKey(
  options?: Parameters<typeof client.setup.v1.calendars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars', keyArgs] as const
}

export function getSetupV1CalendarsQueryOptions(
  options?: Parameters<typeof client.setup.v1.calendars.get>[0],
) {
  return {
    queryKey: getSetupV1CalendarsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.calendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Calendars<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.calendars.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.calendars.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.calendars.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CalendarsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.calendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CalendarsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.calendars.get({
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

export function getPostSetupV1CalendarsMutationKey() {
  return ['setup', '/setup/v1/calendars', 'POST'] as const
}

export function getPostSetupV1CalendarsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.calendars.post>[0]
      options?: Parameters<typeof client.setup.v1.calendars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.calendars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.calendars.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.calendars.post>[0]
            options?: Parameters<typeof client.setup.v1.calendars.post>[1]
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
  const mutationDefaults = getPostSetupV1CalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSetupV1CalendarsBlockIdMutationKey() {
  return ['setup', '/setup/v1/calendars/block/{id}', 'PUT'] as const
}

export function getPutSetupV1CalendarsBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CalendarsBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.calendars
        .block(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1CalendarsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[1]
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
  const mutationDefaults = getPutSetupV1CalendarsBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1CalendarsBlockIdMutationKey() {
  return ['setup', '/setup/v1/calendars/block/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1CalendarsBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1CalendarsBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.calendars
        .block(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1CalendarsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1CalendarsBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1CalendarsBlocksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.blocks>[0]>,
) {
  return ['setup', '/setup/v1/calendars/blocks/{id}', toValue(params)] as const
}

export function getSetupV1CalendarsBlocksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CalendarsBlocksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.calendars
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CalendarsBlocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CalendarsBlocksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CalendarsBlocksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.calendars
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1CalendarsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
) {
  return ['setup', '/setup/v1/calendars/{id}', toValue(params)] as const
}

export function getSetupV1CalendarsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CalendarsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .calendars(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CalendarsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CalendarsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CalendarsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .calendars(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1CalendarsIdMutationKey() {
  return ['setup', '/setup/v1/calendars/{id}', 'PUT'] as const
}

export function getPutSetupV1CalendarsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CalendarsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.calendars(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[1]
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
  const mutationDefaults = getPutSetupV1CalendarsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSetupV1CalendarsIdMutationKey() {
  return ['setup', '/setup/v1/calendars/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1CalendarsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1CalendarsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.calendars(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1CalendarsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostSetupV1CalendarsIdBlockMutationKey() {
  return ['setup', '/setup/v1/calendars/{id}/block', 'POST'] as const
}

export function getPostSetupV1CalendarsIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CalendarsIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .calendars(toValue(params))
        .block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1CalendarsIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[1]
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
  const mutationDefaults = getPostSetupV1CalendarsIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1CalendarsIdBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars/{id}/blocks', toValue(params), keyArgs] as const
}

export function getSetupV1CalendarsIdBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CalendarsIdBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .calendars(toValue(params))
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CalendarsIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CalendarsIdBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CalendarsIdBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .calendars(toValue(params))
          .blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1CalendarsIdRecoverMutationKey() {
  return ['setup', '/setup/v1/calendars/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1CalendarsIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CalendarsIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .calendars(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1CalendarsIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[1]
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
  const mutationDefaults = getPutSetupV1CalendarsIdRecoverMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1CalendarsIdServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars/{id}/services', toValue(params), keyArgs] as const
}

export function getSetupV1CalendarsIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CalendarsIdServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .calendars(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CalendarsIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.calendars>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CalendarsIdServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CalendarsIdServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .calendars(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1CompaniesQueryKey() {
  return ['setup', '/setup/v1/companies'] as const
}

export function getSetupV1CompaniesQueryOptions(
  options?: Parameters<typeof client.setup.v1.companies.get>[0],
) {
  return {
    queryKey: getSetupV1CompaniesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Companies<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.companies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CompaniesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.get({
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

export function getPutSetupV1CompaniesMutationKey() {
  return ['setup', '/setup/v1/companies', 'PUT'] as const
}

export function getPutSetupV1CompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.companies.put>[0]
      options?: Parameters<typeof client.setup.v1.companies.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.companies.put>[0]
            options?: Parameters<typeof client.setup.v1.companies.put>[1]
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
  const mutationDefaults = getPutSetupV1CompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetupV1CompaniesMutationKey() {
  return ['setup', '/setup/v1/companies', 'POST'] as const
}

export function getPostSetupV1CompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.companies.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.companies.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.post>[1]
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
  const mutationDefaults = getPostSetupV1CompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1CompaniesDomainsQueryKey() {
  return ['setup', '/setup/v1/companies/domains'] as const
}

export function getSetupV1CompaniesDomainsQueryOptions(
  options?: Parameters<typeof client.setup.v1.companies.domains.get>[0],
) {
  return {
    queryKey: getSetupV1CompaniesDomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesDomains<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.companies.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CompaniesDomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.domains.get({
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

export function getPostSetupV1CompaniesDomainsMutationKey() {
  return ['setup', '/setup/v1/companies/domains', 'POST'] as const
}

export function getPostSetupV1CompaniesDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.companies.domains.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CompaniesDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1CompaniesDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.companies.domains.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.domains.post>[1]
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
  const mutationDefaults = getPostSetupV1CompaniesDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1CompaniesDomainsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>,
) {
  return ['setup', '/setup/v1/companies/domains/{id}', toValue(params)] as const
}

export function getSetupV1CompaniesDomainsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CompaniesDomainsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesDomainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesDomainsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CompaniesDomainsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1CompaniesDomainsIdMutationKey() {
  return ['setup', '/setup/v1/companies/domains/{id}', 'PUT'] as const
}

export function getPutSetupV1CompaniesDomainsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CompaniesDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies
        .domains(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[1]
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
  const mutationDefaults = getPutSetupV1CompaniesDomainsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1CompaniesDomainsIdMutationKey() {
  return ['setup', '/setup/v1/companies/domains/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1CompaniesDomainsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1CompaniesDomainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies
        .domains(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1CompaniesDomainsIdMutationOptions<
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

export function getSetupV1CompaniesEmailTemplatesQueryKey() {
  return ['setup', '/setup/v1/companies/email/templates'] as const
}

export function getSetupV1CompaniesEmailTemplatesQueryOptions(
  options?: Parameters<typeof client.setup.v1.companies.email.templates.get>[0],
) {
  return {
    queryKey: getSetupV1CompaniesEmailTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.email.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesEmailTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.companies.email.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CompaniesEmailTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.email.templates.get({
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

export function getSetupV1CompaniesEmailTemplatesMasterQueryKey() {
  return ['setup', '/setup/v1/companies/email/templates/master'] as const
}

export function getSetupV1CompaniesEmailTemplatesMasterQueryOptions(
  options?: Parameters<typeof client.setup.v1.companies.email.templates.master.get>[0],
) {
  return {
    queryKey: getSetupV1CompaniesEmailTemplatesMasterQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.email.templates.master.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesEmailTemplatesMaster<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesEmailTemplatesMasterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.companies.email.templates.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CompaniesEmailTemplatesMasterQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.email.templates.master.get({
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

export function getPostSetupV1CompaniesEmailTemplatesMasterMutationKey() {
  return ['setup', '/setup/v1/companies/email/templates/master', 'POST'] as const
}

export function getPostSetupV1CompaniesEmailTemplatesMasterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CompaniesEmailTemplatesMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.email.templates.master.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[1]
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
  const mutationDefaults = getPostSetupV1CompaniesEmailTemplatesMasterMutationOptions<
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

export function getDeleteSetupV1CompaniesEmailTemplatesMasterMutationKey() {
  return ['setup', '/setup/v1/companies/email/templates/master', 'DELETE'] as const
}

export function getDeleteSetupV1CompaniesEmailTemplatesMasterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[0]
      options?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1CompaniesEmailTemplatesMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.email.templates.master.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[0]
            options?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[1]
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
  const mutationDefaults = getDeleteSetupV1CompaniesEmailTemplatesMasterMutationOptions<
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

export function getSetupV1CompaniesEmailTemplatesTemplateNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.email.templates>[0]>,
) {
  return ['setup', '/setup/v1/companies/email/templates/{templateName}', toValue(params)] as const
}

export function getSetupV1CompaniesEmailTemplatesTemplateNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.email.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CompaniesEmailTemplatesTemplateNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.email
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesEmailTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.email.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesEmailTemplatesTemplateNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CompaniesEmailTemplatesTemplateNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.email
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1CompaniesRegionsQueryKey(
  options?: Parameters<typeof client.setup.v1.companies.regions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/companies/regions', keyArgs] as const
}

export function getSetupV1CompaniesRegionsQueryOptions(
  options?: Parameters<typeof client.setup.v1.companies.regions.get>[0],
) {
  return {
    queryKey: getSetupV1CompaniesRegionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesRegions<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesRegionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.companies.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CompaniesRegionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies.regions.get({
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

export function getPostSetupV1CompaniesRegionsMutationKey() {
  return ['setup', '/setup/v1/companies/regions', 'POST'] as const
}

export function getPostSetupV1CompaniesRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.companies.regions.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.regions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1CompaniesRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies.regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1CompaniesRegions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.companies.regions.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.regions.post>[1]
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
  const mutationDefaults = getPostSetupV1CompaniesRegionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1CompaniesRegionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>,
) {
  return ['setup', '/setup/v1/companies/regions/{id}', toValue(params)] as const
}

export function getSetupV1CompaniesRegionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CompaniesRegionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies
        .regions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesRegionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CompaniesRegionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies
          .regions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1CompaniesRegionsIdMutationKey() {
  return ['setup', '/setup/v1/companies/regions/{id}', 'PUT'] as const
}

export function getPutSetupV1CompaniesRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1CompaniesRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies
        .regions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[1]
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
  const mutationDefaults = getPutSetupV1CompaniesRegionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1CompaniesRegionsIdMutationKey() {
  return ['setup', '/setup/v1/companies/regions/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1CompaniesRegionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1CompaniesRegionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.companies
        .regions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.regions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1CompaniesRegionsIdMutationOptions<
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

export function getSetupV1CompaniesTimezonesDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.timezones>[0]>,
) {
  return ['setup', '/setup/v1/companies/timezones/{date}', toValue(params)] as const
}

export function getSetupV1CompaniesTimezonesDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.timezones>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.companies.timezones>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CompaniesTimezonesDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.companies
        .timezones(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CompaniesTimezonesDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.companies.timezones>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CompaniesTimezonesDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.timezones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CompaniesTimezonesDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.companies
          .timezones(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1CustomersQueryKey(
  options?: Parameters<typeof client.setup.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/customers', keyArgs] as const
}

export function getSetupV1CustomersQueryOptions(
  options?: Parameters<typeof client.setup.v1.customers.get>[0],
) {
  return {
    queryKey: getSetupV1CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Customers<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.customers.get({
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

export function getSetupV1CustomersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
) {
  return ['setup', '/setup/v1/customers/{id}', toValue(params)] as const
}

export function getSetupV1CustomersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CustomersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CustomersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CustomersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CustomersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1CustomersIdPrivacyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
) {
  return ['setup', '/setup/v1/customers/{id}/privacy', toValue(params)] as const
}

export function getSetupV1CustomersIdPrivacyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1CustomersIdPrivacyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .customers(toValue(params))
        .privacy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1CustomersIdPrivacy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1CustomersIdPrivacyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1CustomersIdPrivacyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .customers(toValue(params))
          .privacy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1LocationsQueryKey(
  options?: Parameters<typeof client.setup.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/locations', keyArgs] as const
}

export function getSetupV1LocationsQueryOptions(
  options?: Parameters<typeof client.setup.v1.locations.get>[0],
) {
  return {
    queryKey: getSetupV1LocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Locations<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.locations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.locations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.locations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1LocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.locations.get({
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

export function getPostSetupV1LocationsMutationKey() {
  return ['setup', '/setup/v1/locations', 'POST'] as const
}

export function getPostSetupV1LocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.locations.post>[0]
      options?: Parameters<typeof client.setup.v1.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.locations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.locations.post>[0]
            options?: Parameters<typeof client.setup.v1.locations.post>[1]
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
  const mutationDefaults = getPostSetupV1LocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetupV1LocationsBulkMutationKey() {
  return ['setup', '/setup/v1/locations/bulk', 'POST'] as const
}

export function getPostSetupV1LocationsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.locations.bulk.post>[0]
      options?: Parameters<typeof client.setup.v1.locations.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.locations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.locations.bulk.post>[0]
            options?: Parameters<typeof client.setup.v1.locations.bulk.post>[1]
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
  const mutationDefaults = getPostSetupV1LocationsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1LocationsServicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations.services>[0]>,
) {
  return ['setup', '/setup/v1/locations/services/{id}', toValue(params)] as const
}

export function getSetupV1LocationsServicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsServicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.locations
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsServicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsServicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.locations
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSetupV1LocationsServicesIdMutationKey() {
  return ['setup', '/setup/v1/locations/services/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.locations
        .services(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1LocationsServicesIdMutationOptions<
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

export function getSetupV1LocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
) {
  return ['setup', '/setup/v1/locations/{id}', toValue(params)] as const
}

export function getSetupV1LocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1LocationsIdMutationKey() {
  return ['setup', '/setup/v1/locations/{id}', 'PUT'] as const
}

export function getPutSetupV1LocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1LocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.locations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[1]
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
  const mutationDefaults = getPutSetupV1LocationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSetupV1LocationsIdMutationKey() {
  return ['setup', '/setup/v1/locations/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.locations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1LocationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1LocationsIdAppointmentremindersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
) {
  return ['setup', '/setup/v1/locations/{id}/appointmentreminders', toValue(params)] as const
}

export function getSetupV1LocationsIdAppointmentremindersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsIdAppointmentremindersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .appointmentreminders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsIdAppointmentreminders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdAppointmentremindersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsIdAppointmentremindersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .appointmentreminders.get({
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

export function getPutSetupV1LocationsIdAppointmentremindersMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/appointmentreminders', 'PUT'] as const
}

export function getPutSetupV1LocationsIdAppointmentremindersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1LocationsIdAppointmentremindersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .appointmentreminders.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1LocationsIdAppointmentreminders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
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
  const mutationDefaults = getPutSetupV1LocationsIdAppointmentremindersMutationOptions<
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

export function getDeleteSetupV1LocationsIdDeleteallimagesMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/deleteallimages', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdDeleteallimagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdDeleteallimagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .deleteallimages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdDeleteallimages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdDeleteallimagesMutationOptions<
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

export function getDeleteSetupV1LocationsIdDeleteimageMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/deleteimage', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdDeleteimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdDeleteimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .deleteimage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdDeleteimageMutationOptions<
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

export function getSetupV1LocationsIdEmailTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
) {
  return ['setup', '/setup/v1/locations/{id}/email/templates', toValue(params)] as const
}

export function getSetupV1LocationsIdEmailTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsIdEmailTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsIdEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdEmailTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsIdEmailTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .email.templates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1LocationsIdEmailTemplatesMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates', 'POST'] as const
}

export function getPostSetupV1LocationsIdEmailTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsIdEmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsIdEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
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
  const mutationDefaults = getPostSetupV1LocationsIdEmailTemplatesMutationOptions<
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

export function getSetupV1LocationsIdEmailTemplatesMasterQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
) {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', toValue(params)] as const
}

export function getSetupV1LocationsIdEmailTemplatesMasterQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsIdEmailTemplatesMasterQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates.master.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsIdEmailTemplatesMaster<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdEmailTemplatesMasterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsIdEmailTemplatesMasterQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .email.templates.master.get({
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

export function getPostSetupV1LocationsIdEmailTemplatesMasterMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', 'POST'] as const
}

export function getPostSetupV1LocationsIdEmailTemplatesMasterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsIdEmailTemplatesMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates.master.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsIdEmailTemplatesMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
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
  const mutationDefaults = getPostSetupV1LocationsIdEmailTemplatesMasterMutationOptions<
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

export function getDeleteSetupV1LocationsIdEmailTemplatesMasterMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdEmailTemplatesMasterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdEmailTemplatesMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates.master.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdEmailTemplatesMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.setup.v1.locations
                >['email']['templates']['master']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdEmailTemplatesMasterMutationOptions<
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

export function getSetupV1LocationsIdEmailTemplatesTemplateNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0]
  >,
) {
  return [
    'setup',
    '/setup/v1/locations/{id}/email/templates/{templateName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSetupV1LocationsIdEmailTemplatesTemplateNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSetupV1LocationsIdEmailTemplatesTemplateNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsIdEmailTemplatesTemplateName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.locations>['email']['templates']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.locations>['email']['templates']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdEmailTemplatesTemplateNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSetupV1LocationsIdEmailTemplatesTemplateNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .email.templates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/{templateName}', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .email.templates(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.locations>['email']['templates']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['email']['templates']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['email']['templates']
              >['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetupV1LocationsIdGoogleServiceAccountMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/google/service/account', 'POST'] as const
}

export function getPostSetupV1LocationsIdGoogleServiceAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsIdGoogleServiceAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .google.service.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsIdGoogleServiceAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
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
  const mutationDefaults = getPostSetupV1LocationsIdGoogleServiceAccountMutationOptions<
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

export function getDeleteSetupV1LocationsIdGoogleServiceAccountMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/google/service/account', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdGoogleServiceAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdGoogleServiceAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .google.service.account.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdGoogleServiceAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.setup.v1.locations
                >['google']['service']['account']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdGoogleServiceAccountMutationOptions<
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

export function getPutSetupV1LocationsIdHolidaysHolidayIdClosedMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/holidays/{holidayId}/{closed}', 'PUT'] as const
}

export function getPutSetupV1LocationsIdHolidaysHolidayIdClosedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['holidays']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1LocationsIdHolidaysHolidayIdClosedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .holidays(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1LocationsIdHolidaysHolidayIdClosed<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['holidays']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>
              >['put']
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
  const mutationDefaults = getPutSetupV1LocationsIdHolidaysHolidayIdClosedMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSetupV1LocationsIdRecoverMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1LocationsIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1LocationsIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1LocationsIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[1]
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
  const mutationDefaults = getPutSetupV1LocationsIdRecoverMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1LocationsIdServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/locations/{id}/services', toValue(params), keyArgs] as const
}

export function getSetupV1LocationsIdServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1LocationsIdServicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1LocationsIdServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1LocationsIdServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1LocationsIdServicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .locations(toValue(params))
          .services.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1LocationsIdServicesMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/services', 'POST'] as const
}

export function getPostSetupV1LocationsIdServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['services']['post']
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
  const mutationDefaults = getPostSetupV1LocationsIdServicesMutationOptions<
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

export function getDeleteSetupV1LocationsIdServicesMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/services', 'DELETE'] as const
}

export function getDeleteSetupV1LocationsIdServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1LocationsIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .services.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['services']['delete']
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
  const mutationDefaults = getDeleteSetupV1LocationsIdServicesMutationOptions<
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

export function getPutSetupV1LocationsIdSettingsScopeSettingsScopeMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/settings/scope/{settingsScope}', 'PUT'] as const
}

export function getPutSetupV1LocationsIdSettingsScopeSettingsScopeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1LocationsIdSettingsScopeSettingsScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .settings.scope(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1LocationsIdSettingsScopeSettingsScope<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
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
  const mutationDefaults = getPutSetupV1LocationsIdSettingsScopeSettingsScopeMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetupV1LocationsIdUploadimageMutationKey() {
  return ['setup', '/setup/v1/locations/{id}/uploadimage', 'POST'] as const
}

export function getPostSetupV1LocationsIdUploadimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1LocationsIdUploadimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .locations(toValue(params))
        .uploadimage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1LocationsIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']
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
  const mutationDefaults = getPostSetupV1LocationsIdUploadimageMutationOptions<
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

export function getSetupV1ResourcegroupsQueryKey(
  options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resourcegroups', keyArgs] as const
}

export function getSetupV1ResourcegroupsQueryOptions(
  options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0],
) {
  return {
    queryKey: getSetupV1ResourcegroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.resourcegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Resourcegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcegroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1ResourcegroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.resourcegroups.get({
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

export function getPostSetupV1ResourcegroupsMutationKey() {
  return ['setup', '/setup/v1/resourcegroups', 'POST'] as const
}

export function getPostSetupV1ResourcegroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.resourcegroups.post>[0]
      options?: Parameters<typeof client.setup.v1.resourcegroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcegroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resourcegroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Resourcegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.resourcegroups.post>[0]
            options?: Parameters<typeof client.setup.v1.resourcegroups.post>[1]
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
  const mutationDefaults = getPostSetupV1ResourcegroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1ResourcegroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
) {
  return ['setup', '/setup/v1/resourcegroups/{id}', toValue(params)] as const
}

export function getSetupV1ResourcegroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcegroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resourcegroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcegroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcegroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resourcegroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcegroupsIdMutationKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}', 'PUT'] as const
}

export function getPutSetupV1ResourcegroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcegroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resourcegroups(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcegroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1ResourcegroupsIdMutationKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcegroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcegroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resourcegroups(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ResourcegroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutSetupV1ResourcegroupsIdRecoverMutationKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1ResourcegroupsIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcegroupsIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resourcegroups(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcegroupsIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resourcegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']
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
  const mutationDefaults = getPutSetupV1ResourcegroupsIdRecoverMutationOptions<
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

export function getSetupV1ResourcesQueryKey(
  options?: Parameters<typeof client.setup.v1.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources', keyArgs] as const
}

export function getSetupV1ResourcesQueryOptions(
  options?: Parameters<typeof client.setup.v1.resources.get>[0],
) {
  return {
    queryKey: getSetupV1ResourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Resources<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1ResourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.resources.get({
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

export function getPostSetupV1ResourcesMutationKey() {
  return ['setup', '/setup/v1/resources', 'POST'] as const
}

export function getPostSetupV1ResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.resources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.resources.post>[0]
      options?: Parameters<typeof client.setup.v1.resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.resources.post>[0]
            options?: Parameters<typeof client.setup.v1.resources.post>[1]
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
  const mutationDefaults = getPostSetupV1ResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1ResourcesAllocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>,
) {
  return ['setup', '/setup/v1/resources/allocations/{id}', toValue(params)] as const
}

export function getSetupV1ResourcesAllocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesAllocationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.resources
        .allocations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesAllocationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesAllocationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.resources
          .allocations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcesAllocationsIdMutationKey() {
  return ['setup', '/setup/v1/resources/allocations/{id}', 'PUT'] as const
}

export function getPutSetupV1ResourcesAllocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesAllocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources
        .allocations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesAllocationsIdMutationOptions<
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

export function getDeleteSetupV1ResourcesAllocationsIdMutationKey() {
  return ['setup', '/setup/v1/resources/allocations/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcesAllocationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcesAllocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources
        .allocations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources.allocations>['delete']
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
  const mutationDefaults = getDeleteSetupV1ResourcesAllocationsIdMutationOptions<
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

export function getPutSetupV1ResourcesBlockIdMutationKey() {
  return ['setup', '/setup/v1/resources/block/{id}', 'PUT'] as const
}

export function getPutSetupV1ResourcesBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources
        .block(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1ResourcesBlockIdMutationKey() {
  return ['setup', '/setup/v1/resources/block/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcesBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcesBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources
        .block(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ResourcesBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ResourcesBlocksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.blocks>[0]>,
) {
  return ['setup', '/setup/v1/resources/blocks/{id}', toValue(params)] as const
}

export function getSetupV1ResourcesBlocksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesBlocksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.resources
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesBlocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesBlocksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesBlocksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.resources
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcesBulkMutationKey() {
  return ['setup', '/setup/v1/resources/bulk', 'PUT'] as const
}

export function getPutSetupV1ResourcesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.resources.bulk.put>[0]
      options?: Parameters<typeof client.setup.v1.resources.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.resources.bulk.put>[0]
            options?: Parameters<typeof client.setup.v1.resources.bulk.put>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetupV1ResourcesBulkMutationKey() {
  return ['setup', '/setup/v1/resources/bulk', 'POST'] as const
}

export function getPostSetupV1ResourcesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.resources.bulk.post>[0]
      options?: Parameters<typeof client.setup.v1.resources.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ResourcesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.resources.bulk.post>[0]
            options?: Parameters<typeof client.setup.v1.resources.bulk.post>[1]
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
  const mutationDefaults = getPostSetupV1ResourcesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1ResourcesTimezonesQueryKey() {
  return ['setup', '/setup/v1/resources/timezones'] as const
}

export function getSetupV1ResourcesTimezonesQueryOptions(
  options?: Parameters<typeof client.setup.v1.resources.timezones.get>[0],
) {
  return {
    queryKey: getSetupV1ResourcesTimezonesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.resources.timezones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesTimezones<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesTimezonesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.resources.timezones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1ResourcesTimezonesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.resources.timezones.get({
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

export function getSetupV1ResourcesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}', toValue(params), keyArgs] as const
}

export function getSetupV1ResourcesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcesIdMutationKey() {
  return ['setup', '/setup/v1/resources/{id}', 'PUT'] as const
}

export function getPutSetupV1ResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSetupV1ResourcesIdMutationKey() {
  return ['setup', '/setup/v1/resources/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.resources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ResourcesIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ResourcesIdAllocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}/allocations', toValue(params), keyArgs] as const
}

export function getSetupV1ResourcesIdAllocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesIdAllocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdAllocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesIdAllocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .allocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1ResourcesIdAllocationsMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/allocations', 'POST'] as const
}

export function getPostSetupV1ResourcesIdAllocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesIdAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .allocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ResourcesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['allocations']['post']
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
  const mutationDefaults = getPostSetupV1ResourcesIdAllocationsMutationOptions<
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

export function getSetupV1ResourcesIdAvailabilityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
) {
  return ['setup', '/setup/v1/resources/{id}/availability', toValue(params)] as const
}

export function getSetupV1ResourcesIdAvailabilityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesIdAvailabilityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .availability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesIdAvailability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdAvailabilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesIdAvailabilityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .availability.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcesIdAvailabilityMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/availability', 'PUT'] as const
}

export function getPutSetupV1ResourcesIdAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesIdAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .availability.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['availability']['put']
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
  const mutationDefaults = getPutSetupV1ResourcesIdAvailabilityMutationOptions<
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

export function getPostSetupV1ResourcesIdBlockMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/block', 'POST'] as const
}

export function getPostSetupV1ResourcesIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ResourcesIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[1]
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
  const mutationDefaults = getPostSetupV1ResourcesIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ResourcesIdBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}/blocks', toValue(params), keyArgs] as const
}

export function getSetupV1ResourcesIdBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ResourcesIdBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ResourcesIdBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'setup',
    '/setup/v1/resources/{id}/calendar/auth/google/{googleEmailAddress}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .calendar.auth.google(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .calendar.auth.google(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'setup',
    '/setup/v1/resources/{id}/calendar/auth/outlook/{outlookEmailAddress}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .calendar.auth.outlook(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .resources(toValue(params))
          .calendar.auth.outlook(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSetupV1ResourcesIdDeleteimageMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/deleteimage', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcesIdDeleteimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcesIdDeleteimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .deleteimage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcesIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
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
  const mutationDefaults = getDeleteSetupV1ResourcesIdDeleteimageMutationOptions<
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

export function getPutSetupV1ResourcesIdReassignAppointmentsResourceIdMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/reassign/appointments/{resourceId}', 'PUT'] as const
}

export function getPutSetupV1ResourcesIdReassignAppointmentsResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesIdReassignAppointmentsResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .reassign.appointments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesIdReassignAppointmentsResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']
              >['put']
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
  const mutationDefaults = getPutSetupV1ResourcesIdReassignAppointmentsResourceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSetupV1ResourcesIdRecoverMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1ResourcesIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesIdRecoverMutationOptions<TError, TOnMutateResult>(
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

export function getPutSetupV1ResourcesIdServicesMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'PUT'] as const
}

export function getPutSetupV1ResourcesIdServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ResourcesIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .services.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[1]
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
  const mutationDefaults = getPutSetupV1ResourcesIdServicesMutationOptions<TError, TOnMutateResult>(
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

export function getPostSetupV1ResourcesIdServicesMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'POST'] as const
}

export function getPostSetupV1ResourcesIdServicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['services']['post']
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
  const mutationDefaults = getPostSetupV1ResourcesIdServicesMutationOptions<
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

export function getDeleteSetupV1ResourcesIdServicesMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'DELETE'] as const
}

export function getDeleteSetupV1ResourcesIdServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ResourcesIdServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .services.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['services']['delete']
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
  const mutationDefaults = getDeleteSetupV1ResourcesIdServicesMutationOptions<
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

export function getPostSetupV1ResourcesIdUploadimageMutationKey() {
  return ['setup', '/setup/v1/resources/{id}/uploadimage', 'POST'] as const
}

export function getPostSetupV1ResourcesIdUploadimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ResourcesIdUploadimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .resources(toValue(params))
        .uploadimage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ResourcesIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']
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
  const mutationDefaults = getPostSetupV1ResourcesIdUploadimageMutationOptions<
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

export function getSetupV1ServicegroupsQueryKey(
  options?: Parameters<typeof client.setup.v1.servicegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/servicegroups', keyArgs] as const
}

export function getSetupV1ServicegroupsQueryOptions(
  options?: Parameters<typeof client.setup.v1.servicegroups.get>[0],
) {
  return {
    queryKey: getSetupV1ServicegroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.servicegroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Servicegroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicegroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.servicegroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1ServicegroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.servicegroups.get({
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

export function getPostSetupV1ServicegroupsMutationKey() {
  return ['setup', '/setup/v1/servicegroups', 'POST'] as const
}

export function getPostSetupV1ServicegroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.servicegroups.post>[0]
      options?: Parameters<typeof client.setup.v1.servicegroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicegroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.servicegroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.servicegroups.post>[0]
            options?: Parameters<typeof client.setup.v1.servicegroups.post>[1]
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
  const mutationDefaults = getPostSetupV1ServicegroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1ServicegroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
) {
  return ['setup', '/setup/v1/servicegroups/{id}', toValue(params)] as const
}

export function getSetupV1ServicegroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicegroupsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .servicegroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicegroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicegroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicegroupsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .servicegroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ServicegroupsIdMutationKey() {
  return ['setup', '/setup/v1/servicegroups/{id}', 'PUT'] as const
}

export function getPutSetupV1ServicegroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicegroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .servicegroups(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ServicegroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1ServicegroupsIdMutationKey() {
  return ['setup', '/setup/v1/servicegroups/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ServicegroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicegroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .servicegroups(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ServicegroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutSetupV1ServicegroupsIdRecoverMutationKey() {
  return ['setup', '/setup/v1/servicegroups/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1ServicegroupsIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicegroupsIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .servicegroups(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicegroupsIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.servicegroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']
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
  const mutationDefaults = getPutSetupV1ServicegroupsIdRecoverMutationOptions<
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

export function getSetupV1ServicesQueryKey(
  options?: Parameters<typeof client.setup.v1.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services', keyArgs] as const
}

export function getSetupV1ServicesQueryOptions(
  options?: Parameters<typeof client.setup.v1.services.get>[0],
) {
  return {
    queryKey: getSetupV1ServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1Services<
  TData = Extract<
    Awaited<ReturnType<typeof client.setup.v1.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.v1.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupV1ServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.services.get({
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

export function getPostSetupV1ServicesMutationKey() {
  return ['setup', '/setup/v1/services', 'POST'] as const
}

export function getPostSetupV1ServicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.v1.services.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.services.post>[0]
      options?: Parameters<typeof client.setup.v1.services.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.services.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.services.post>[0]
            options?: Parameters<typeof client.setup.v1.services.post>[1]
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
  const mutationDefaults = getPostSetupV1ServicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupV1ServicesAllocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>,
) {
  return ['setup', '/setup/v1/services/allocations/{id}', toValue(params)] as const
}

export function getSetupV1ServicesAllocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesAllocationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.services
        .allocations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesAllocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesAllocationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesAllocationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.services
          .allocations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ServicesAllocationsIdMutationKey() {
  return ['setup', '/setup/v1/services/allocations/{id}', 'PUT'] as const
}

export function getPutSetupV1ServicesAllocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicesAllocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services
        .allocations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ServicesAllocationsIdMutationOptions<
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

export function getDeleteSetupV1ServicesAllocationsIdMutationKey() {
  return ['setup', '/setup/v1/services/allocations/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ServicesAllocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicesAllocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services
        .allocations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.allocations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services.allocations>['delete']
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
  const mutationDefaults = getDeleteSetupV1ServicesAllocationsIdMutationOptions<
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

export function getPutSetupV1ServicesBlockIdMutationKey() {
  return ['setup', '/setup/v1/services/block/{id}', 'PUT'] as const
}

export function getPutSetupV1ServicesBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicesBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services
        .block(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ServicesBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSetupV1ServicesBlockIdMutationKey() {
  return ['setup', '/setup/v1/services/block/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ServicesBlockIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.block>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicesBlockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services
        .block(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.block>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ServicesBlockIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ServicesBlocksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.blocks>[0]>,
) {
  return ['setup', '/setup/v1/services/blocks/{id}', toValue(params)] as const
}

export function getSetupV1ServicesBlocksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.blocks>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services.blocks>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesBlocksIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1.services
        .blocks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesBlocksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.blocks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesBlocksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services.blocks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesBlocksIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1.services
          .blocks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1ServicesCalendarMutationKey() {
  return ['setup', '/setup/v1/services/calendar', 'POST'] as const
}

export function getPostSetupV1ServicesCalendarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.setup.v1.services.calendar.post>[0]
      options?: Parameters<typeof client.setup.v1.services.calendar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesCalendarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services.calendar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ServicesCalendar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.setup.v1.services.calendar.post>[0]
            options?: Parameters<typeof client.setup.v1.services.calendar.post>[1]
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
  const mutationDefaults = getPostSetupV1ServicesCalendarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSetupV1ServicesCalendarIdMutationKey() {
  return ['setup', '/setup/v1/services/calendar/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ServicesCalendarIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.calendar>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicesCalendarIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services
        .calendar(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicesCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services.calendar>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ServicesCalendarIdMutationOptions<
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

export function getSetupV1ServicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
) {
  return ['setup', '/setup/v1/services/{id}', toValue(params)] as const
}

export function getSetupV1ServicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ServicesIdMutationKey() {
  return ['setup', '/setup/v1/services/{id}', 'PUT'] as const
}

export function getPutSetupV1ServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[1]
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
  const mutationDefaults = getPutSetupV1ServicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSetupV1ServicesIdMutationKey() {
  return ['setup', '/setup/v1/services/{id}', 'DELETE'] as const
}

export function getDeleteSetupV1ServicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1.services(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[1]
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
  const mutationDefaults = getDeleteSetupV1ServicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ServicesIdAllocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/allocations', toValue(params), keyArgs] as const
}

export function getSetupV1ServicesIdAllocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdAllocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdAllocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdAllocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .allocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1ServicesIdAllocationsMutationKey() {
  return ['setup', '/setup/v1/services/{id}/allocations', 'POST'] as const
}

export function getPostSetupV1ServicesIdAllocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesIdAllocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .allocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['allocations']['post']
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
  const mutationDefaults = getPostSetupV1ServicesIdAllocationsMutationOptions<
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

export function getPostSetupV1ServicesIdAllocationsBulkMutationKey() {
  return ['setup', '/setup/v1/services/{id}/allocations/bulk', 'POST'] as const
}

export function getPostSetupV1ServicesIdAllocationsBulkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesIdAllocationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .allocations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ServicesIdAllocationsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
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
  const mutationDefaults = getPostSetupV1ServicesIdAllocationsBulkMutationOptions<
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

export function getSetupV1ServicesIdAvailabilityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
) {
  return ['setup', '/setup/v1/services/{id}/availability', toValue(params)] as const
}

export function getSetupV1ServicesIdAvailabilityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdAvailabilityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .availability.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesIdAvailability<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdAvailabilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdAvailabilityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .availability.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSetupV1ServicesIdAvailabilityMutationKey() {
  return ['setup', '/setup/v1/services/{id}/availability', 'PUT'] as const
}

export function getPutSetupV1ServicesIdAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicesIdAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .availability.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['availability']['put']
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
  const mutationDefaults = getPutSetupV1ServicesIdAvailabilityMutationOptions<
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

export function getPostSetupV1ServicesIdBlockMutationKey() {
  return ['setup', '/setup/v1/services/{id}/block', 'POST'] as const
}

export function getPostSetupV1ServicesIdBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesIdBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ServicesIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[1]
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
  const mutationDefaults = getPostSetupV1ServicesIdBlockMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ServicesIdBlocksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/blocks', toValue(params), keyArgs] as const
}

export function getSetupV1ServicesIdBlocksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdBlocksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdBlocksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .blocks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetupV1ServicesIdCalendarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/calendar', toValue(params), keyArgs] as const
}

export function getSetupV1ServicesIdCalendarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdCalendarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .calendar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesIdCalendar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdCalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdCalendarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .calendar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSetupV1ServicesIdDeleteimageMutationKey() {
  return ['setup', '/setup/v1/services/{id}/deleteimage', 'DELETE'] as const
}

export function getDeleteSetupV1ServicesIdDeleteimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetupV1ServicesIdDeleteimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .deleteimage.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSetupV1ServicesIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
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
  const mutationDefaults = getDeleteSetupV1ServicesIdDeleteimageMutationOptions<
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

export function getPutSetupV1ServicesIdRecoverMutationKey() {
  return ['setup', '/setup/v1/services/{id}/recover', 'PUT'] as const
}

export function getPutSetupV1ServicesIdRecoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetupV1ServicesIdRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .recover.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSetupV1ServicesIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[1]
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
  const mutationDefaults = getPutSetupV1ServicesIdRecoverMutationOptions<TError, TOnMutateResult>(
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

export function getSetupV1ServicesIdResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/resources', toValue(params), keyArgs] as const
}

export function getSetupV1ServicesIdResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0],
) {
  return {
    queryKey: computed(() => getSetupV1ServicesIdResourcesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSetupV1ServicesIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSetupV1ServicesIdResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSetupV1ServicesIdResourcesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.v1
          .services(toValue(params))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSetupV1ServicesIdUploadimageMutationKey() {
  return ['setup', '/setup/v1/services/{id}/uploadimage', 'POST'] as const
}

export function getPostSetupV1ServicesIdUploadimageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupV1ServicesIdUploadimageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.v1
        .services(toValue(params))
        .uploadimage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetupV1ServicesIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.setup.v1.services>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['uploadimage']['post']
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
  const mutationDefaults = getPostSetupV1ServicesIdUploadimageMutationOptions<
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
