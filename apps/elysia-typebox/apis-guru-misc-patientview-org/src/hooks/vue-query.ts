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

export function getAuthKey() {
  return ['auth'] as const
}

export function getPatientKey() {
  return ['patient'] as const
}

export function getPatientmanagementKey() {
  return ['patientmanagement'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostAuthLoginMutationKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function getPostAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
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
  const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthLogoutTokenMutationKey() {
  return ['auth', '/auth/logout/{token}', 'DELETE'] as const
}

export function getDeleteAuthLogoutTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.auth.logout>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthLogoutTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.logout(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthLogoutToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.auth.logout>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[1]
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
  const mutationDefaults = getDeleteAuthLogoutTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthTokenBasicuserinformationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.auth>[0]>,
) {
  return ['auth', '/auth/{token}/basicuserinformation', toValue(params)] as const
}

export function getAuthTokenBasicuserinformationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.auth>[0]>,
  options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthTokenBasicuserinformationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .auth(toValue(params))
        .basicuserinformation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAuthTokenBasicuserinformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.auth>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthTokenBasicuserinformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAuthTokenBasicuserinformationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .auth(toValue(params))
          .basicuserinformation.get({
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

export function getPatientUserIdBasicQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patient>[0]>,
) {
  return ['patient', '/patient/{userId}/basic', toValue(params)] as const
}

export function getPatientUserIdBasicQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patient>[0]>,
  options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0],
) {
  return {
    queryKey: computed(() => getPatientUserIdBasicQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patient(toValue(params))
        .basic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientUserIdBasic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patient>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientUserIdBasicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPatientUserIdBasicQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patient(toValue(params))
          .basic.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatientmanagementDiagnosesQueryKey() {
  return ['patientmanagement', '/patientmanagement/diagnoses'] as const
}

export function getPatientmanagementDiagnosesQueryOptions(
  options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0],
) {
  return {
    queryKey: getPatientmanagementDiagnosesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.patientmanagement.diagnoses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePatientmanagementDiagnoses<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientmanagementDiagnosesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPatientmanagementDiagnosesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.patientmanagement.diagnoses.get({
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

export function getPatientmanagementLookuptypesQueryKey() {
  return ['patientmanagement', '/patientmanagement/lookuptypes'] as const
}

export function getPatientmanagementLookuptypesQueryOptions(
  options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0],
) {
  return {
    queryKey: getPatientmanagementLookuptypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.patientmanagement.lookuptypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePatientmanagementLookuptypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientmanagementLookuptypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPatientmanagementLookuptypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.patientmanagement.lookuptypes.get({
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

export function getPostPatientmanagementValidateMutationKey() {
  return ['patientmanagement', '/patientmanagement/validate', 'POST'] as const
}

export function getPostPatientmanagementValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.patientmanagement.validate.post>[0]
      options?: Parameters<typeof client.patientmanagement.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientmanagementValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.patientmanagement.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientmanagementValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.validate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.patientmanagement.validate.post>[0]
            options?: Parameters<typeof client.patientmanagement.validate.post>[1]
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
  const mutationDefaults = getPostPatientmanagementValidateMutationOptions<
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

export function getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
) {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .patientmanagement(toValue(params))
        .group(toValue(params2))
        .identifier(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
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
                  ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .patientmanagement(toValue(params))
          .group(toValue(params2))
          .identifier(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdMutationKey() {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    'POST',
  ] as const
}

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patientmanagement(toValue(params))
        .group(toValue(params2))
        .identifier(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
              >['post']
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
  const mutationDefaults =
    getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdMutationOptions<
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

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesMutationKey() {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}/surgeries',
    'POST',
  ] as const
}

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['surgeries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
          >['surgeries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['surgeries']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['surgeries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .patientmanagement(toValue(params))
        .group(toValue(params2))
        .identifier(toValue(params3))
        .surgeries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
        >['surgeries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.patientmanagement>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.patientmanagement>['group']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
                >['surgeries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
              >['surgeries']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
              >['surgeries']['post']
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
  const mutationDefaults =
    getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesMutationOptions<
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

export function getUserUserIdAvailableobservationheadingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/availableobservationheadings', toValue(params)] as const
}

export function getUserUserIdAvailableobservationheadingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdAvailableobservationheadingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .availableobservationheadings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserIdAvailableobservationheadings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdAvailableobservationheadingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdAvailableobservationheadingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .availableobservationheadings.get({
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

export function getUserUserIdObservationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/observations', toValue(params), keyArgs] as const
}

export function getUserUserIdObservationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdObservationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .observations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdObservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdObservationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .observations.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdObservationsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
) {
  return ['user', '/user/{userId}/observations/{code}', toValue(params), toValue(params2)] as const
}

export function getUserUserIdObservationsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserUserIdObservationsCodeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .observations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserIdObservationsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdObservationsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdObservationsCodeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .observations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdObservationsCodePatiententeredQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
) {
  return [
    'user',
    '/user/{userId}/observations/{code}/patiententered',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUserUserIdObservationsCodePatiententeredQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserUserIdObservationsCodePatiententeredQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .observations(toValue(params2))
        .patiententered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserIdObservationsCodePatiententered<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.user>['observations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdObservationsCodePatiententeredQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUserUserIdObservationsCodePatiententeredQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .observations(toValue(params2))
          .patiententered.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserUserIdPatiententeredobservationheadingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
) {
  return ['user', '/user/{userId}/patiententeredobservationheadings', toValue(params)] as const
}

export function getUserUserIdPatiententeredobservationheadingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<
    ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUserUserIdPatiententeredobservationheadingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .patiententeredobservationheadings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserUserIdPatiententeredobservationheadings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUserUserIdPatiententeredobservationheadingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserUserIdPatiententeredobservationheadingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .patiententeredobservationheadings.get({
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
