import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.auth.logout>[0]) {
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
      const { data, error } = await client.auth.logout(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAuthLogoutToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.auth.logout>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAuthLogoutTokenMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthTokenBasicuserinformationQueryKey(
  params: Parameters<typeof client.auth>[0],
) {
  return ['auth', '/auth/{token}/basicuserinformation', params] as const
}

export function getAuthTokenBasicuserinformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth>[0],
  options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTokenBasicuserinformationQueryKey>
  >({
    queryKey: getAuthTokenBasicuserinformationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .auth(params)
        .basicuserinformation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAuthTokenBasicuserinformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.auth>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthTokenBasicuserinformationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAuthTokenBasicuserinformationQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientUserIdBasicQueryKey(params: Parameters<typeof client.patient>[0]) {
  return ['patient', '/patient/{userId}/basic', params] as const
}

export function getPatientUserIdBasicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patient>[0],
  options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientUserIdBasicQueryKey>
  >({
    queryKey: getPatientUserIdBasicQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patient(params)
        .basic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientUserIdBasic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.patient>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientUserIdBasicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientUserIdBasicQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatientmanagementDiagnosesQueryKey() {
  return ['patientmanagement', '/patientmanagement/diagnoses'] as const
}

export function getPatientmanagementDiagnosesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientmanagementDiagnosesQueryKey>
  >({
    queryKey: getPatientmanagementDiagnosesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.patientmanagement.diagnoses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPatientmanagementDiagnoses<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientmanagementDiagnosesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPatientmanagementDiagnosesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatientmanagementLookuptypesQueryKey() {
  return ['patientmanagement', '/patientmanagement/lookuptypes'] as const
}

export function getPatientmanagementLookuptypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPatientmanagementLookuptypesQueryKey>
  >({
    queryKey: getPatientmanagementLookuptypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.patientmanagement.lookuptypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPatientmanagementLookuptypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPatientmanagementLookuptypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientmanagementLookuptypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostPatientmanagementValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPatientmanagementValidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey(
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
) {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    params,
    params2,
    params3,
  ] as const
}

export function getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryOptions<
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
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey>
  >({
    queryKey: getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .patientmanagement(params)
        .group(params2)
        .identifier(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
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
  params: () => Parameters<typeof client.patientmanagement>[0],
  params2: () => Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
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
        .patientmanagement(params)
        .group(params2)
        .identifier(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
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
  params: () => Parameters<typeof client.patientmanagement>[0],
  params2: () => Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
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
        .patientmanagement(params)
        .group(params2)
        .identifier(params3)
        .surgeries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries<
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
  params: () => Parameters<typeof client.patientmanagement>[0],
  params2: () => Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserUserIdAvailableobservationheadingsQueryKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/availableobservationheadings', params] as const
}

export function getUserUserIdAvailableobservationheadingsQueryOptions<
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
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdAvailableobservationheadingsQueryKey>
  >({
    queryKey: getUserUserIdAvailableobservationheadingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .availableobservationheadings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdAvailableobservationheadings<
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
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdAvailableobservationheadingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdAvailableobservationheadingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdObservationsQueryKey(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/observations', params, keyArgs] as const
}

export function getUserUserIdObservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdObservationsQueryKey>
  >({
    queryKey: getUserUserIdObservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .observations.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdObservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdObservationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUserUserIdObservationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdObservationsCodeQueryKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
) {
  return ['user', '/user/{userId}/observations/{code}', params, params2] as const
}

export function getUserUserIdObservationsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdObservationsCodeQueryKey>
  >({
    queryKey: getUserUserIdObservationsCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .observations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdObservationsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.user>[0],
  params2: () => Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdObservationsCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdObservationsCodeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdObservationsCodePatiententeredQueryKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
) {
  return ['user', '/user/{userId}/observations/{code}/patiententered', params, params2] as const
}

export function getUserUserIdObservationsCodePatiententeredQueryOptions<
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
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getUserUserIdObservationsCodePatiententeredQueryKey>
  >({
    queryKey: getUserUserIdObservationsCodePatiententeredQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .observations(params2)
        .patiententered.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdObservationsCodePatiententered<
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
  params: () => Parameters<typeof client.user>[0],
  params2: () => Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getUserUserIdObservationsCodePatiententeredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdObservationsCodePatiententeredQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUserUserIdPatiententeredobservationheadingsQueryKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/patiententeredobservationheadings', params] as const
}

export function getUserUserIdPatiententeredobservationheadingsQueryOptions<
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
  params: Parameters<typeof client.user>[0],
  options?: Parameters<
    ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdPatiententeredobservationheadingsQueryKey>
  >({
    queryKey: getUserUserIdPatiententeredobservationheadingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .patiententeredobservationheadings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserIdPatiententeredobservationheadings<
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
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdPatiententeredobservationheadingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUserUserIdPatiententeredobservationheadingsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
