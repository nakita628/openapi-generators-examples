import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.contacts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.contacts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectContactsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['district']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getContactsIdDistrictQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectContactsIdStudent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.contacts>['student']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.contacts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContactsIdStudentQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDistrictAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.district_admins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.district_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.district_admins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictAdminsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDistrictAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.district_admins>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.district_admins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictAdminsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDistricts<
  TData = Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.districts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.districts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDistrictsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.districts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDistrictsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.districts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDistrictsIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['admins']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictsIdAdminsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDistrictsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['schools']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDistrictsIdSchoolsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDistrictsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['sections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDistrictsIdSectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDistrictsIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDistrictsIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDistrictsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['students']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDistrictsIdStudentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDistrictsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.districts>['teachers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.districts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getDistrictsIdTeachersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchoolAdmins<
  TData = Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.school_admins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.school_admins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.school_admins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolAdminsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchoolAdminsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.school_admins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolAdminsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSchoolAdminsIdSchools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.school_admins>['schools']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.school_admins>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSchoolAdminsIdSchoolsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSchools<
  TData = Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schools.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSchoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.schools.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSchoolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schools>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.schools>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSchoolsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['district']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schools>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsIdDistrictQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSchoolsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['sections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schools>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsIdSectionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSchoolsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['students']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schools>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsIdStudentsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSchoolsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schools>['teachers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.schools>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSchoolsIdTeachersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSections<
  TData = Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectSectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sections>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSectionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSectionsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['district']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSectionsIdDistrictQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSectionsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['school']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSectionsIdSchoolQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSectionsIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['students']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSectionsIdStudentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectSectionsIdTeacher<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teacher']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSectionsIdTeacherQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectSectionsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sections>['teachers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sections>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSectionsIdTeachersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectStudents<
  TData = Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.students.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.students.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.students.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectStudentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.students>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectStudentsIdContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['contacts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudentsIdContactsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectStudentsIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['district']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudentsIdDistrictQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectStudentsIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['school']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStudentsIdSchoolQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectStudentsIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['sections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudentsIdSectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectStudentsIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.students>['teachers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.students>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStudentsIdTeachersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTeachers<
  TData = Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teachers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teachers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teachers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeachersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectTeachersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teachers>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeachersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectTeachersIdDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['district']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeachersIdDistrictQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTeachersIdGradeLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['grade_levels']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeachersIdGradeLevelsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTeachersIdSchool<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['school']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeachersIdSchoolQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectTeachersIdSections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['sections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeachersIdSectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectTeachersIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teachers>['students']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teachers>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeachersIdStudentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
