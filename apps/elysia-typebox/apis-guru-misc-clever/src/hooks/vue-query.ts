import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getContactsKey() {
  return ['contacts'] as const
}

export function getDistrictAdminsKey() {
  return ['district_admins'] as const
}

export function getDistrictsKey() {
  return ['districts'] as const
}

export function getSchoolAdminsKey() {
  return ['school_admins'] as const
}

export function getSchoolsKey() {
  return ['schools'] as const
}

export function getSectionsKey() {
  return ['sections'] as const
}

export function getStudentsKey() {
  return ['students'] as const
}

export function getTeachersKey() {
  return ['teachers'] as const
}

export function getContactsQueryKey(options?: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions(options?: Parameters<typeof client.contacts.get>[0]) {
  return {
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.contacts.get({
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

export function getContactsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{id}', toValue(params)] as const
}

export function getContactsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsIdDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{id}/district', toValue(params)] as const
}

export function getContactsIdDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['district']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdDistrictQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdDistrictQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .district.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContactsIdStudentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
) {
  return ['contacts', '/contacts/{id}/student', toValue(params)] as const
}

export function getContactsIdStudentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: Parameters<ReturnType<typeof client.contacts>['student']['get']>[0],
) {
  return {
    queryKey: computed(() => getContactsIdStudentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .contacts(toValue(params))
        .student.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContactsIdStudent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.contacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContactsIdStudentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['student']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContactsIdStudentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .contacts(toValue(params))
          .student.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictAdminsQueryKey(
  options?: Parameters<typeof client.district_admins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['district_admins', '/district_admins', keyArgs] as const
}

export function getDistrictAdminsQueryOptions(
  options?: Parameters<typeof client.district_admins.get>[0],
) {
  return {
    queryKey: getDistrictAdminsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.district_admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.district_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
          ReturnType<typeof getDistrictAdminsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.district_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDistrictAdminsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.district_admins.get({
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

export function getDistrictAdminsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.district_admins>[0]>,
) {
  return ['district_admins', '/district_admins/{id}', toValue(params)] as const
}

export function getDistrictAdminsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.district_admins>[0]>,
  options?: Parameters<ReturnType<typeof client.district_admins>['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictAdminsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .district_admins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.district_admins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictAdminsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictAdminsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .district_admins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsQueryKey() {
  return ['districts', '/districts'] as const
}

export function getDistrictsQueryOptions(options?: Parameters<typeof client.districts.get>[0]) {
  return {
    queryKey: getDistrictsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.districts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDistricts<
  TData = Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.districts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
          ReturnType<typeof getDistrictsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.districts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDistrictsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.districts.get({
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

export function getDistrictsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}', toValue(params), keyArgs] as const
}

export function getDistrictsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdAdminsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
) {
  return ['districts', '/districts/{id}/admins', toValue(params)] as const
}

export function getDistrictsIdAdminsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['admins']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdAdminsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdAdminsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdAdminsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .admins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdSchoolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/schools', toValue(params), keyArgs] as const
}

export function getDistrictsIdSchoolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdSchoolsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .schools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdSchoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdSchoolsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .schools.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/sections', toValue(params), keyArgs] as const
}

export function getDistrictsIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
) {
  return ['districts', '/districts/{id}/status', toValue(params)] as const
}

export function getDistrictsIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdStudentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/students', toValue(params), keyArgs] as const
}

export function getDistrictsIdStudentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdStudentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdStudentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdStudentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .students.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDistrictsIdTeachersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/teachers', toValue(params), keyArgs] as const
}

export function getDistrictsIdTeachersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0],
) {
  return {
    queryKey: computed(() => getDistrictsIdTeachersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .districts(toValue(params))
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDistrictsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.districts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDistrictsIdTeachersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDistrictsIdTeachersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .districts(toValue(params))
          .teachers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolAdminsQueryKey(options?: Parameters<typeof client.school_admins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins', keyArgs] as const
}

export function getSchoolAdminsQueryOptions(
  options?: Parameters<typeof client.school_admins.get>[0],
) {
  return {
    queryKey: getSchoolAdminsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.school_admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.school_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
          ReturnType<typeof getSchoolAdminsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.school_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchoolAdminsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.school_admins.get({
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

export function getSchoolAdminsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins/{id}', toValue(params), keyArgs] as const
}

export function getSchoolAdminsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolAdminsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .school_admins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolAdminsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolAdminsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .school_admins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolAdminsIdSchoolsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins/{id}/schools', toValue(params), keyArgs] as const
}

export function getSchoolAdminsIdSchoolsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolAdminsIdSchoolsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .school_admins(toValue(params))
        .schools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolAdminsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.school_admins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolAdminsIdSchoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolAdminsIdSchoolsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .school_admins(toValue(params))
          .schools.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolsQueryKey(options?: Parameters<typeof client.schools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools', keyArgs] as const
}

export function getSchoolsQueryOptions(options?: Parameters<typeof client.schools.get>[0]) {
  return {
    queryKey: getSchoolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchools<
  TData = Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
          ReturnType<typeof getSchoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSchoolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schools.get({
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

export function getSchoolsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
) {
  return ['schools', '/schools/{id}', toValue(params)] as const
}

export function getSchoolsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schools(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schools(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolsIdDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
) {
  return ['schools', '/schools/{id}/district', toValue(params)] as const
}

export function getSchoolsIdDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['district']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolsIdDistrictQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schools(toValue(params))
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolsIdDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolsIdDistrictQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schools(toValue(params))
          .district.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolsIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/sections', toValue(params), keyArgs] as const
}

export function getSchoolsIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolsIdSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schools(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolsIdSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolsIdSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schools(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolsIdStudentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/students', toValue(params), keyArgs] as const
}

export function getSchoolsIdStudentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolsIdStudentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schools(toValue(params))
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolsIdStudentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolsIdStudentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schools(toValue(params))
          .students.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSchoolsIdTeachersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/teachers', toValue(params), keyArgs] as const
}

export function getSchoolsIdTeachersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSchoolsIdTeachersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schools(toValue(params))
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSchoolsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schools>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSchoolsIdTeachersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSchoolsIdTeachersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schools(toValue(params))
          .teachers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsQueryKey(options?: Parameters<typeof client.sections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections', keyArgs] as const
}

export function getSectionsQueryOptions(options?: Parameters<typeof client.sections.get>[0]) {
  return {
    queryKey: getSectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSections<
  TData = Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
          ReturnType<typeof getSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sections.get({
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

export function getSectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
) {
  return ['sections', '/sections/{id}', toValue(params)] as const
}

export function getSectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsIdDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
) {
  return ['sections', '/sections/{id}/district', toValue(params)] as const
}

export function getSectionsIdDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['district']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdDistrictQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdDistrictQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .district.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsIdSchoolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
) {
  return ['sections', '/sections/{id}/school', toValue(params)] as const
}

export function getSectionsIdSchoolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['school']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdSchoolQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdSchoolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdSchoolQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .school.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsIdStudentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{id}/students', toValue(params), keyArgs] as const
}

export function getSectionsIdStudentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdStudentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdStudentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdStudentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .students.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsIdTeacherQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
) {
  return ['sections', '/sections/{id}/teacher', toValue(params)] as const
}

export function getSectionsIdTeacherQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['teacher']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdTeacherQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .teacher.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsIdTeacher<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdTeacherQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teacher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdTeacherQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .teacher.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSectionsIdTeachersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{id}/teachers', toValue(params), keyArgs] as const
}

export function getSectionsIdTeachersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSectionsIdTeachersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sections(toValue(params))
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSectionsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSectionsIdTeachersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSectionsIdTeachersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sections(toValue(params))
          .teachers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsQueryKey(options?: Parameters<typeof client.students.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students', keyArgs] as const
}

export function getStudentsQueryOptions(options?: Parameters<typeof client.students.get>[0]) {
  return {
    queryKey: getStudentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.students.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStudents<
  TData = Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.students.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
          ReturnType<typeof getStudentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.students.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStudentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.students.get({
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

export function getStudentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}', toValue(params), keyArgs] as const
}

export function getStudentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.students>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsIdContactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/contacts', toValue(params), keyArgs] as const
}

export function getStudentsIdContactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdContactsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdContactsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .contacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsIdDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
) {
  return ['students', '/students/{id}/district', toValue(params)] as const
}

export function getStudentsIdDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['district']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdDistrictQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdDistrictQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .district.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsIdSchoolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
) {
  return ['students', '/students/{id}/school', toValue(params)] as const
}

export function getStudentsIdSchoolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['school']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdSchoolQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdSchoolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdSchoolQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .school.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/sections', toValue(params), keyArgs] as const
}

export function getStudentsIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStudentsIdTeachersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/teachers', toValue(params), keyArgs] as const
}

export function getStudentsIdTeachersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0],
) {
  return {
    queryKey: computed(() => getStudentsIdTeachersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .students(toValue(params))
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStudentsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.students>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStudentsIdTeachersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStudentsIdTeachersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .students(toValue(params))
          .teachers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersQueryKey(options?: Parameters<typeof client.teachers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers', keyArgs] as const
}

export function getTeachersQueryOptions(options?: Parameters<typeof client.teachers.get>[0]) {
  return {
    queryKey: getTeachersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teachers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeachers<
  TData = Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teachers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
          ReturnType<typeof getTeachersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teachers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeachersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teachers.get({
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

export function getTeachersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}', toValue(params), keyArgs] as const
}

export function getTeachersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersIdDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
) {
  return ['teachers', '/teachers/{id}/district', toValue(params)] as const
}

export function getTeachersIdDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['district']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdDistrictQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdDistrictQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .district.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersIdGradeLevelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
) {
  return ['teachers', '/teachers/{id}/grade_levels', toValue(params)] as const
}

export function getTeachersIdGradeLevelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['grade_levels']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdGradeLevelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .grade_levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersIdGradeLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdGradeLevelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['grade_levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdGradeLevelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .grade_levels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersIdSchoolQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
) {
  return ['teachers', '/teachers/{id}/school', toValue(params)] as const
}

export function getTeachersIdSchoolQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['school']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdSchoolQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdSchoolQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdSchoolQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .school.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersIdSectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}/sections', toValue(params), keyArgs] as const
}

export function getTeachersIdSectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdSectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdSectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdSectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .sections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeachersIdStudentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}/students', toValue(params), keyArgs] as const
}

export function getTeachersIdStudentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeachersIdStudentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teachers(toValue(params))
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeachersIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teachers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeachersIdStudentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeachersIdStudentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teachers(toValue(params))
          .students.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
