import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAuthLoginKey() {
  return ['auth', '/auth/login', 'POST'] as const
}

export function usePostAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.login.post>[0]
      options?: Parameters<typeof client.auth.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.login.post>[0]
        options?: Parameters<typeof client.auth.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.login.post>[0]
            options?: Parameters<typeof client.auth.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAuthLogoutTokenKey() {
  return ['auth', '/auth/logout/{token}', 'DELETE'] as const
}

export function useDeleteAuthLogoutToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth.logout>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAuthLogoutTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth.logout>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.auth.logout>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.logout(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthTokenBasicuserinformationKey(params: Parameters<typeof client.auth>[0]) {
  return ['auth', '/auth/{token}/basicuserinformation', params] as const
}

export function useGetAuthTokenBasicuserinformation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthTokenBasicuserinformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth(params).basicuserinformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthTokenBasicuserinformation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.auth>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.auth>['basicuserinformation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthTokenBasicuserinformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.auth>['basicuserinformation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth(params).basicuserinformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPatientUserIdBasicKey(params: Parameters<typeof client.patient>[0]) {
  return ['patient', '/patient/{userId}/basic', params] as const
}

export function useGetPatientUserIdBasic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientUserIdBasicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patient(params).basic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPatientUserIdBasic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.patient>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.patient>['basic']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientUserIdBasicKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.patient>['basic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patient(params).basic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPatientmanagementDiagnosesKey() {
  return ['patientmanagement', '/patientmanagement/diagnoses'] as const
}

export function useGetPatientmanagementDiagnoses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementDiagnosesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patientmanagement.diagnoses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPatientmanagementDiagnoses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.patientmanagement.diagnoses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementDiagnosesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.patientmanagement.diagnoses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patientmanagement.diagnoses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPatientmanagementLookuptypesKey() {
  return ['patientmanagement', '/patientmanagement/lookuptypes'] as const
}

export function useGetPatientmanagementLookuptypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementLookuptypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patientmanagement.lookuptypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPatientmanagementLookuptypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.patientmanagement.lookuptypes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementLookuptypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.patientmanagement.lookuptypes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.patientmanagement.lookuptypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPatientmanagementValidateKey() {
  return ['patientmanagement', '/patientmanagement/validate', 'POST'] as const
}

export function usePostPatientmanagementValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.patientmanagement.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.patientmanagement.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.patientmanagement.validate.post>[0]
      options?: Parameters<typeof client.patientmanagement.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPatientmanagementValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.patientmanagement.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.patientmanagement.validate.post>[0]
        options?: Parameters<typeof client.patientmanagement.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.patientmanagement.validate.post>[0]
            options?: Parameters<typeof client.patientmanagement.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.patientmanagement.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdKey(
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

export function useGetPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .patientmanagement(params)
          .group(params2)
          .identifier(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .patientmanagement(params)
          .group(params2)
          .identifier(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdKey() {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .patientmanagement(params)
          .group(params2)
          .identifier(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesKey() {
  return [
    'patientmanagement',
    '/patientmanagement/{userId}/group/{groupId}/identifier/{identifierId}/surgeries',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.patientmanagement>[0],
  params2: Parameters<ReturnType<typeof client.patientmanagement>['group']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.patientmanagement>['group']>['identifier']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .patientmanagement(params)
          .group(params2)
          .identifier(params3)
          .surgeries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserUserIdAvailableobservationheadingsKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/availableobservationheadings', params] as const
}

export function useGetUserUserIdAvailableobservationheadings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdAvailableobservationheadingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .availableobservationheadings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdAvailableobservationheadings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user>['availableobservationheadings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdAvailableobservationheadingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['availableobservationheadings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .availableobservationheadings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdObservationsKey(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/observations', params, keyArgs] as const
}

export function useGetUserUserIdObservations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).observations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdObservations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.user>['observations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user>['observations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).observations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdObservationsCodeKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
) {
  return ['user', '/user/{userId}/observations/{code}', params, params2] as const
}

export function useGetUserUserIdObservationsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).observations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdObservationsCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.user>['observations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user>['observations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user(params).observations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdObservationsCodePatiententeredKey(
  params: Parameters<typeof client.user>[0],
  params2: Parameters<ReturnType<typeof client.user>['observations']>[0],
) {
  return ['user', '/user/{userId}/observations/{code}/patiententered', params, params2] as const
}

export function useGetUserUserIdObservationsCodePatiententered<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsCodePatiententeredKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .observations(params2)
          .patiententered.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdObservationsCodePatiententered<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdObservationsCodePatiententeredKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.user>['observations']>['patiententered']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .observations(params2)
          .patiententered.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserUserIdPatiententeredobservationheadingsKey(
  params: Parameters<typeof client.user>[0],
) {
  return ['user', '/user/{userId}/patiententeredobservationheadings', params] as const
}

export function useGetUserUserIdPatiententeredobservationheadings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdPatiententeredobservationheadingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .patiententeredobservationheadings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserUserIdPatiententeredobservationheadings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.user>['patiententeredobservationheadings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserUserIdPatiententeredobservationheadingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.user>['patiententeredobservationheadings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .user(params)
          .patiententeredobservationheadings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
