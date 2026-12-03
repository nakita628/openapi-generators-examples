import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options?: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsIdQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}', params] as const
}

export function getContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdQueryKey>
  >({
    queryKey: getContactsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsIdDistrictQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}/district', params] as const
}

export function getContactsIdDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['district']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdDistrictQueryKey>
  >({
    queryKey: getContactsIdDistrictQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getContactsIdStudentQueryKey(params: Parameters<typeof client.contacts>[0]) {
  return ['contacts', '/contacts/{id}/student', params] as const
}

export function getContactsIdStudentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: Parameters<ReturnType<typeof client.contacts>['student']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContactsIdStudentQueryKey>
  >({
    queryKey: getContactsIdStudentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .contacts(params)
        .student.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdStudentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['student']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContactsIdStudentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContactsIdStudent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.contacts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContactsIdStudentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.contacts>['student']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContactsIdStudentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictAdminsQueryKey(
  options?: Parameters<typeof client.district_admins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['district_admins', '/district_admins', keyArgs] as const
}

export function getDistrictAdminsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.district_admins.get>>['error'], null>,
>(options?: Parameters<typeof client.district_admins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictAdminsQueryKey>
  >({
    queryKey: getDistrictAdminsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.district_admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDistrictAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.district_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.district_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.district_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.district_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictAdminsIdQueryKey(params: Parameters<typeof client.district_admins>[0]) {
  return ['district_admins', '/district_admins/{id}', params] as const
}

export function getDistrictAdminsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district_admins>[0],
  options?: Parameters<ReturnType<typeof client.district_admins>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictAdminsIdQueryKey>
  >({
    queryKey: getDistrictAdminsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .district_admins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.district_admins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictAdminsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictAdminsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.district_admins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictAdminsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.district_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictAdminsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsQueryKey() {
  return ['districts', '/districts'] as const
}

export function getDistrictsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.districts.get>>['error'], null>,
>(options?: Parameters<typeof client.districts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsQueryKey>
  >({
    queryKey: getDistrictsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.districts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDistricts<
  TData = Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.districts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.districts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistricts<
  TData = Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.districts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.districts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsIdQueryKey(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}', params, keyArgs] as const
}

export function getDistrictsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdQueryKey>
  >({
    queryKey: getDistrictsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDistrictsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsIdAdminsQueryKey(params: Parameters<typeof client.districts>[0]) {
  return ['districts', '/districts/{id}/admins', params] as const
}

export function getDistrictsIdAdminsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['admins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdAdminsQueryKey>
  >({
    queryKey: getDistrictsIdAdminsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsIdAdminsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictsIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsIdAdminsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsIdSchoolsQueryKey(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/schools', params, keyArgs] as const
}

export function getDistrictsIdSchoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdSchoolsQueryKey>
  >({
    queryKey: getDistrictsIdSchoolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .schools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsIdSchoolsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['schools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsIdSchoolsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsIdSectionsQueryKey(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/sections', params, keyArgs] as const
}

export function getDistrictsIdSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdSectionsQueryKey>
  >({
    queryKey: getDistrictsIdSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdSectionsQueryKey>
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
      ...getDistrictsIdSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictsIdSectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictsIdStatusQueryKey(params: Parameters<typeof client.districts>[0]) {
  return ['districts', '/districts/{id}/status', params] as const
}

export function getDistrictsIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdStatusQueryKey>
  >({
    queryKey: getDistrictsIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDistrictsIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDistrictsIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDistrictsIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDistrictsIdStudentsQueryKey(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/students', params, keyArgs] as const
}

export function getDistrictsIdStudentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdStudentsQueryKey>
  >({
    queryKey: getDistrictsIdStudentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdStudentsQueryKey>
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
      ...getDistrictsIdStudentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictsIdStudentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDistrictsIdTeachersQueryKey(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['districts', '/districts/{id}/teachers', params, keyArgs] as const
}

export function getDistrictsIdTeachersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDistrictsIdTeachersQueryKey>
  >({
    queryKey: getDistrictsIdTeachersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .districts(params)
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdTeachersQueryKey>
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
      ...getDistrictsIdTeachersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDistrictsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.districts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.districts>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDistrictsIdTeachersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSchoolAdminsQueryKey(options?: Parameters<typeof client.school_admins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins', keyArgs] as const
}

export function getSchoolAdminsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.school_admins.get>>['error'], null>,
>(options?: Parameters<typeof client.school_admins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolAdminsQueryKey>
  >({
    queryKey: getSchoolAdminsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.school_admins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchoolAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.school_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.school_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.school_admins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.school_admins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolAdminsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolAdminsIdQueryKey(
  params: Parameters<typeof client.school_admins>[0],
  options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins/{id}', params, keyArgs] as const
}

export function getSchoolAdminsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.school_admins>[0],
  options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolAdminsIdQueryKey>
  >({
    queryKey: getSchoolAdminsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .school_admins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.school_admins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolAdminsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.school_admins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.school_admins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolAdminsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolAdminsIdSchoolsQueryKey(
  params: Parameters<typeof client.school_admins>[0],
  options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['school_admins', '/school_admins/{id}/schools', params, keyArgs] as const
}

export function getSchoolAdminsIdSchoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.school_admins>[0],
  options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolAdminsIdSchoolsQueryKey>
  >({
    queryKey: getSchoolAdminsIdSchoolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .school_admins(params)
        .schools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.school_admins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsIdSchoolsQueryKey>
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
      ...getSchoolAdminsIdSchoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSchoolAdminsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.school_admins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsIdSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.school_admins>['schools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSchoolAdminsIdSchoolsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSchoolsQueryKey(options?: Parameters<typeof client.schools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools', keyArgs] as const
}

export function getSchoolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schools.get>>['error'], null>,
>(options?: Parameters<typeof client.schools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsQueryKey>
  >({
    queryKey: getSchoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchools<
  TData = Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchools<
  TData = Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolsIdQueryKey(params: Parameters<typeof client.schools>[0]) {
  return ['schools', '/schools/{id}', params] as const
}

export function getSchoolsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsIdQueryKey>
  >({
    queryKey: getSchoolsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSchoolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolsIdDistrictQueryKey(params: Parameters<typeof client.schools>[0]) {
  return ['schools', '/schools/{id}/district', params] as const
}

export function getSchoolsIdDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['district']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsIdDistrictQueryKey>
  >({
    queryKey: getSchoolsIdDistrictQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schools(params)
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolsIdSectionsQueryKey(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/sections', params, keyArgs] as const
}

export function getSchoolsIdSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsIdSectionsQueryKey>
  >({
    queryKey: getSchoolsIdSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schools(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolsIdStudentsQueryKey(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/students', params, keyArgs] as const
}

export function getSchoolsIdStudentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsIdStudentsQueryKey>
  >({
    queryKey: getSchoolsIdStudentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schools(params)
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSchoolsIdTeachersQueryKey(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schools', '/schools/{id}/teachers', params, keyArgs] as const
}

export function getSchoolsIdTeachersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSchoolsIdTeachersQueryKey>
  >({
    queryKey: getSchoolsIdTeachersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schools(params)
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSchoolsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchoolsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schools>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSchoolsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsQueryKey(options?: Parameters<typeof client.sections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections', keyArgs] as const
}

export function getSectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sections.get>>['error'], null>,
>(options?: Parameters<typeof client.sections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsQueryKey>
  >({
    queryKey: getSectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSections<
  TData = Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSections<
  TData = Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{id}', params] as const
}

export function getSectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdQueryKey>
  >({
    queryKey: getSectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdDistrictQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{id}/district', params] as const
}

export function getSectionsIdDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['district']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdDistrictQueryKey>
  >({
    queryKey: getSectionsIdDistrictQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdSchoolQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{id}/school', params] as const
}

export function getSectionsIdSchoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['school']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdSchoolQueryKey>
  >({
    queryKey: getSectionsIdSchoolQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdStudentsQueryKey(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{id}/students', params, keyArgs] as const
}

export function getSectionsIdStudentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdStudentsQueryKey>
  >({
    queryKey: getSectionsIdStudentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdTeacherQueryKey(params: Parameters<typeof client.sections>[0]) {
  return ['sections', '/sections/{id}/teacher', params] as const
}

export function getSectionsIdTeacherQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['teacher']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdTeacherQueryKey>
  >({
    queryKey: getSectionsIdTeacherQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .teacher.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdTeacherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teacher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdTeacherQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsIdTeacher<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdTeacherQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teacher']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdTeacherQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSectionsIdTeachersQueryKey(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sections', '/sections/{id}/teachers', params, keyArgs] as const
}

export function getSectionsIdTeachersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSectionsIdTeachersQueryKey>
  >({
    queryKey: getSectionsIdTeachersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sections(params)
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSectionsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSectionsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sections>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSectionsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsQueryKey(options?: Parameters<typeof client.students.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students', keyArgs] as const
}

export function getStudentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.students.get>>['error'], null>,
>(options?: Parameters<typeof client.students.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsQueryKey>
  >({
    queryKey: getStudentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.students.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStudents<
  TData = Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.students.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.students.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudents<
  TData = Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.students.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.students.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdQueryKey(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}', params, keyArgs] as const
}

export function getStudentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.students>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdQueryKey>
  >({
    queryKey: getStudentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStudentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.students>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.students>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdContactsQueryKey(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/contacts', params, keyArgs] as const
}

export function getStudentsIdContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdContactsQueryKey>
  >({
    queryKey: getStudentsIdContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .contacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdContactsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['contacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdContactsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdDistrictQueryKey(params: Parameters<typeof client.students>[0]) {
  return ['students', '/students/{id}/district', params] as const
}

export function getStudentsIdDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['district']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdDistrictQueryKey>
  >({
    queryKey: getStudentsIdDistrictQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdSchoolQueryKey(params: Parameters<typeof client.students>[0]) {
  return ['students', '/students/{id}/school', params] as const
}

export function getStudentsIdSchoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['school']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdSchoolQueryKey>
  >({
    queryKey: getStudentsIdSchoolQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdSectionsQueryKey(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/sections', params, keyArgs] as const
}

export function getStudentsIdSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdSectionsQueryKey>
  >({
    queryKey: getStudentsIdSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStudentsIdTeachersQueryKey(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['students', '/students/{id}/teachers', params, keyArgs] as const
}

export function getStudentsIdTeachersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStudentsIdTeachersQueryKey>
  >({
    queryKey: getStudentsIdTeachersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .students(params)
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStudentsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStudentsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.students>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.students>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStudentsIdTeachersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersQueryKey(options?: Parameters<typeof client.teachers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers', keyArgs] as const
}

export function getTeachersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teachers.get>>['error'], null>,
>(options?: Parameters<typeof client.teachers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersQueryKey>
  >({
    queryKey: getTeachersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teachers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeachers<
  TData = Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teachers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teachers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachers<
  TData = Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teachers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teachers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersIdQueryKey(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}', params, keyArgs] as const
}

export function getTeachersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdQueryKey>
  >({
    queryKey: getTeachersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTeachersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersIdDistrictQueryKey(params: Parameters<typeof client.teachers>[0]) {
  return ['teachers', '/teachers/{id}/district', params] as const
}

export function getTeachersIdDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['district']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdDistrictQueryKey>
  >({
    queryKey: getTeachersIdDistrictQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .district.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachersIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdDistrictQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['district']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersIdDistrictQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersIdGradeLevelsQueryKey(params: Parameters<typeof client.teachers>[0]) {
  return ['teachers', '/teachers/{id}/grade_levels', params] as const
}

export function getTeachersIdGradeLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['grade_levels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdGradeLevelsQueryKey>
  >({
    queryKey: getTeachersIdGradeLevelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .grade_levels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdGradeLevelsQueryKey>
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
      ...getTeachersIdGradeLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTeachersIdGradeLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdGradeLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['grade_levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTeachersIdGradeLevelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTeachersIdSchoolQueryKey(params: Parameters<typeof client.teachers>[0]) {
  return ['teachers', '/teachers/{id}/school', params] as const
}

export function getTeachersIdSchoolQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['school']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdSchoolQueryKey>
  >({
    queryKey: getTeachersIdSchoolQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .school.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachersIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdSchoolQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['school']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersIdSchoolQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersIdSectionsQueryKey(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}/sections', params, keyArgs] as const
}

export function getTeachersIdSectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdSectionsQueryKey>
  >({
    queryKey: getTeachersIdSectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachersIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['sections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersIdSectionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeachersIdStudentsQueryKey(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teachers', '/teachers/{id}/students', params, keyArgs] as const
}

export function getTeachersIdStudentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeachersIdStudentsQueryKey>
  >({
    queryKey: getTeachersIdStudentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teachers(params)
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTeachersIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeachersIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teachers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teachers>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTeachersIdStudentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
