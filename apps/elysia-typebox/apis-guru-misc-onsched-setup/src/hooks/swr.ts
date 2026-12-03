import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSetupKey() {
  return ['setup'] as const
}

export function getGetSetupV1AppointmentsKey(
  options?: Parameters<typeof client.setup.v1.appointments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/appointments', keyArgs] as const
}

export function useGetSetupV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.appointments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.appointments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.appointments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1AppointmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.appointments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.appointments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Appointments<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.appointments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.appointments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.appointments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1AppointmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.appointments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.appointments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1AppointmentsIdKey(
  params: Parameters<typeof client.setup.v1.appointments>[0],
) {
  return ['setup', '/setup/v1/appointments/{id}', params] as const
}

export function useGetSetupV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.appointments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.appointments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1AppointmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.appointments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1AppointmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.appointments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.appointments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1AppointmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.appointments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.appointments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1AppointmentsIdReassignResourceResourceIdKey() {
  return ['setup', '/setup/v1/appointments/{id}/reassign/resource/{resourceId}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.setup.v1.appointments>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1AppointmentsIdReassignResourceResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.appointments>['reassign']['resource']>['put']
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
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .appointments(params)
          .reassign.resource(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1BusinessusersKey(
  options?: Parameters<typeof client.setup.v1.businessusers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers', keyArgs] as const
}

export function useGetSetupV1Businessusers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.businessusers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Businessusers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.businessusers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.businessusers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1BusinessusersKey() {
  return ['setup', '/setup/v1/businessusers', 'POST'] as const
}

export function usePostSetupV1Businessusers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.businessusers.post>[0]
      options?: Parameters<typeof client.setup.v1.businessusers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1BusinessusersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.businessusers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.businessusers.post>[0]
        options?: Parameters<typeof client.setup.v1.businessusers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.businessusers.post>[0]
            options?: Parameters<typeof client.setup.v1.businessusers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.businessusers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1BusinessusersPermissionsKey(
  options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers/permissions', keyArgs] as const
}

export function useGetSetupV1BusinessusersPermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1BusinessusersPermissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.businessusers.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersPermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.businessusers.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1BusinessusersEmailCompaniesKey(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/businessusers/{email}/companies', params, keyArgs] as const
}

export function useGetSetupV1BusinessusersEmailCompanies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersEmailCompaniesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .businessusers(params)
          .companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1BusinessusersEmailCompanies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersEmailCompaniesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .businessusers(params)
          .companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1BusinessusersIdKey(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
) {
  return ['setup', '/setup/v1/businessusers/{id}', params] as const
}

export function useGetSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1BusinessusersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.businessusers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1BusinessusersIdKey() {
  return ['setup', '/setup/v1/businessusers/{id}', 'PUT'] as const
}

export function usePutSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1BusinessusersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .businessusers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1BusinessusersIdKey() {
  return ['setup', '/setup/v1/businessusers/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1BusinessusersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.businessusers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1BusinessusersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.businessusers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.businessusers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .businessusers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CalendarsKey(
  options?: Parameters<typeof client.setup.v1.calendars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars', keyArgs] as const
}

export function useGetSetupV1Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.calendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.calendars.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1CalendarsKey() {
  return ['setup', '/setup/v1/calendars', 'POST'] as const
}

export function usePostSetupV1Calendars<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.calendars.post>[0]
      options?: Parameters<typeof client.setup.v1.calendars.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CalendarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.calendars.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.calendars.post>[0]
        options?: Parameters<typeof client.setup.v1.calendars.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.calendars.post>[0]
            options?: Parameters<typeof client.setup.v1.calendars.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.calendars.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1CalendarsBlockIdKey() {
  return ['setup', '/setup/v1/calendars/block/{id}', 'PUT'] as const
}

export function usePutSetupV1CalendarsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CalendarsBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.calendars
          .block(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1CalendarsBlockIdKey() {
  return ['setup', '/setup/v1/calendars/block/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1CalendarsBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1CalendarsBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars.block>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.calendars
          .block(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CalendarsBlocksIdKey(
  params: Parameters<typeof client.setup.v1.calendars.blocks>[0],
) {
  return ['setup', '/setup/v1/calendars/blocks/{id}', params] as const
}

export function useGetSetupV1CalendarsBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CalendarsBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CalendarsIdKey(
  params: Parameters<typeof client.setup.v1.calendars>[0],
) {
  return ['setup', '/setup/v1/calendars/{id}', params] as const
}

export function useGetSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1CalendarsIdKey() {
  return ['setup', '/setup/v1/calendars/{id}', 'PUT'] as const
}

export function usePutSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CalendarsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.calendars(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1CalendarsIdKey() {
  return ['setup', '/setup/v1/calendars/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1CalendarsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1CalendarsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .calendars(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1CalendarsIdBlockKey() {
  return ['setup', '/setup/v1/calendars/{id}/block', 'POST'] as const
}

export function usePostSetupV1CalendarsIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CalendarsIdBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .calendars(params)
          .block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CalendarsIdBlocksKey(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars/{id}/blocks', params, keyArgs] as const
}

export function useGetSetupV1CalendarsIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CalendarsIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1CalendarsIdRecoverKey() {
  return ['setup', '/setup/v1/calendars/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1CalendarsIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CalendarsIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['recover']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .calendars(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CalendarsIdServicesKey(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/calendars/{id}/services', params, keyArgs] as const
}

export function useGetSetupV1CalendarsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CalendarsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.calendars>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.calendars>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CalendarsIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.calendars>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.calendars(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CompaniesKey() {
  return ['setup', '/setup/v1/companies'] as const
}

export function useGetSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupV1CompaniesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSetupV1CompaniesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1CompaniesKey() {
  return ['setup', '/setup/v1/companies', 'PUT'] as const
}

export function usePutSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.companies.put>[0]
      options?: Parameters<typeof client.setup.v1.companies.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.companies.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.companies.put>[0]
        options?: Parameters<typeof client.setup.v1.companies.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.companies.put>[0]
            options?: Parameters<typeof client.setup.v1.companies.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1CompaniesKey() {
  return ['setup', '/setup/v1/companies', 'POST'] as const
}

export function usePostSetupV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.companies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.companies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.companies.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.companies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.companies.post>[0]
        options?: Parameters<typeof client.setup.v1.companies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.companies.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesDomainsKey() {
  return ['setup', '/setup/v1/companies/domains'] as const
}

export function useGetSetupV1CompaniesDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesDomainsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesDomainsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1CompaniesDomainsKey() {
  return ['setup', '/setup/v1/companies/domains', 'POST'] as const
}

export function usePostSetupV1CompaniesDomains<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.companies.domains.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CompaniesDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.domains.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.companies.domains.post>[0]
        options?: Parameters<typeof client.setup.v1.companies.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.companies.domains.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesDomainsIdKey(
  params: Parameters<typeof client.setup.v1.companies.domains>[0],
) {
  return ['setup', '/setup/v1/companies/domains/{id}', params] as const
}

export function useGetSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesDomainsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.domains>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesDomainsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1CompaniesDomainsIdKey() {
  return ['setup', '/setup/v1/companies/domains/{id}', 'PUT'] as const
}

export function usePutSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CompaniesDomainsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies
          .domains(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1CompaniesDomainsIdKey() {
  return ['setup', '/setup/v1/companies/domains/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1CompaniesDomainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1CompaniesDomainsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.domains>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.domains>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies
          .domains(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesEmailTemplatesKey() {
  return ['setup', '/setup/v1/companies/email/templates'] as const
}

export function useGetSetupV1CompaniesEmailTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesEmailTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CompaniesEmailTemplatesMasterKey() {
  return ['setup', '/setup/v1/companies/email/templates/master'] as const
}

export function useGetSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.email.templates.master.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesMasterKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.setup.v1.companies.email.templates.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.email.templates.master.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesMasterKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.setup.v1.companies.email.templates.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1CompaniesEmailTemplatesMasterKey() {
  return ['setup', '/setup/v1/companies/email/templates/master', 'POST'] as const
}

export function usePostSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CompaniesEmailTemplatesMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[0]
        options?: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.email.templates.master.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.email.templates.master.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1CompaniesEmailTemplatesMasterKey() {
  return ['setup', '/setup/v1/companies/email/templates/master', 'DELETE'] as const
}

export function useDeleteSetupV1CompaniesEmailTemplatesMaster<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[0]
      options?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1CompaniesEmailTemplatesMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.email.templates.master.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[0]
        options?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[0]
            options?: Parameters<typeof client.setup.v1.companies.email.templates.master.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.email.templates.master.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesEmailTemplatesTemplateNameKey(
  params: Parameters<typeof client.setup.v1.companies.email.templates>[0],
) {
  return ['setup', '/setup/v1/companies/email/templates/{templateName}', params] as const
}

export function useGetSetupV1CompaniesEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.email
          .templates(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesEmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.email
          .templates(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CompaniesRegionsKey(
  options?: Parameters<typeof client.setup.v1.companies.regions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/companies/regions', keyArgs] as const
}

export function useGetSetupV1CompaniesRegions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesRegions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.companies.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.regions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1CompaniesRegionsKey() {
  return ['setup', '/setup/v1/companies/regions', 'POST'] as const
}

export function usePostSetupV1CompaniesRegions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.companies.regions.post>[0]
      options?: Parameters<typeof client.setup.v1.companies.regions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1CompaniesRegionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.companies.regions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.companies.regions.post>[0]
        options?: Parameters<typeof client.setup.v1.companies.regions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.companies.regions.post>[0]
            options?: Parameters<typeof client.setup.v1.companies.regions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies.regions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesRegionsIdKey(
  params: Parameters<typeof client.setup.v1.companies.regions>[0],
) {
  return ['setup', '/setup/v1/companies/regions/{id}', params] as const
}

export function useGetSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesRegionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesRegionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1CompaniesRegionsIdKey() {
  return ['setup', '/setup/v1/companies/regions/{id}', 'PUT'] as const
}

export function usePutSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1CompaniesRegionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies
          .regions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1CompaniesRegionsIdKey() {
  return ['setup', '/setup/v1/companies/regions/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1CompaniesRegionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1CompaniesRegionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.companies.regions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.companies
          .regions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1CompaniesTimezonesDateKey(
  params: Parameters<typeof client.setup.v1.companies.timezones>[0],
) {
  return ['setup', '/setup/v1/companies/timezones/{date}', params] as const
}

export function useGetSetupV1CompaniesTimezonesDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.timezones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.timezones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesTimezonesDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.timezones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CompaniesTimezonesDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.companies.timezones>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.companies.timezones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CompaniesTimezonesDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.companies.timezones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.companies.timezones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CustomersKey(
  options?: Parameters<typeof client.setup.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/customers', keyArgs] as const
}

export function useGetSetupV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CustomersIdKey(
  params: Parameters<typeof client.setup.v1.customers>[0],
) {
  return ['setup', '/setup/v1/customers/{id}', params] as const
}

export function useGetSetupV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CustomersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1CustomersIdPrivacyKey(
  params: Parameters<typeof client.setup.v1.customers>[0],
) {
  return ['setup', '/setup/v1/customers/{id}/privacy', params] as const
}

export function useGetSetupV1CustomersIdPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersIdPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers(params).privacy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1CustomersIdPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1CustomersIdPrivacyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.customers>['privacy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.customers(params).privacy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1LocationsKey(
  options?: Parameters<typeof client.setup.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/locations', keyArgs] as const
}

export function useGetSetupV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1LocationsKey() {
  return ['setup', '/setup/v1/locations', 'POST'] as const
}

export function usePostSetupV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.locations.post>[0]
      options?: Parameters<typeof client.setup.v1.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.locations.post>[0]
        options?: Parameters<typeof client.setup.v1.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.locations.post>[0]
            options?: Parameters<typeof client.setup.v1.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1LocationsBulkKey() {
  return ['setup', '/setup/v1/locations/bulk', 'POST'] as const
}

export function usePostSetupV1LocationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.locations.bulk.post>[0]
      options?: Parameters<typeof client.setup.v1.locations.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.locations.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.locations.bulk.post>[0]
        options?: Parameters<typeof client.setup.v1.locations.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.locations.bulk.post>[0]
            options?: Parameters<typeof client.setup.v1.locations.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.locations.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsServicesIdKey(
  params: Parameters<typeof client.setup.v1.locations.services>[0],
) {
  return ['setup', '/setup/v1/locations/services/{id}', params] as const
}

export function useGetSetupV1LocationsServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsServicesIdKey() {
  return ['setup', '/setup/v1/locations/services/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1LocationsServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsServicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations.services>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.locations
          .services(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
) {
  return ['setup', '/setup/v1/locations/{id}', params] as const
}

export function useGetSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1LocationsIdKey() {
  return ['setup', '/setup/v1/locations/{id}', 'PUT'] as const
}

export function usePutSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1LocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.locations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdKey() {
  return ['setup', '/setup/v1/locations/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdAppointmentremindersKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
) {
  return ['setup', '/setup/v1/locations/{id}/appointmentreminders', params] as const
}

export function useGetSetupV1LocationsIdAppointmentreminders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdAppointmentremindersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .appointmentreminders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsIdAppointmentreminders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdAppointmentremindersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .appointmentreminders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1LocationsIdAppointmentremindersKey() {
  return ['setup', '/setup/v1/locations/{id}/appointmentreminders', 'PUT'] as const
}

export function usePutSetupV1LocationsIdAppointmentreminders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1LocationsIdAppointmentremindersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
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
              ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['appointmentreminders']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .appointmentreminders.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdDeleteallimagesKey() {
  return ['setup', '/setup/v1/locations/{id}/deleteallimages', 'DELETE'] as const
}

export function useDeleteSetupV1LocationsIdDeleteallimages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdDeleteallimagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteallimages']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .deleteallimages.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdDeleteimageKey() {
  return ['setup', '/setup/v1/locations/{id}/deleteimage', 'DELETE'] as const
}

export function useDeleteSetupV1LocationsIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdDeleteimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['deleteimage']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .deleteimage.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdEmailTemplatesKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
) {
  return ['setup', '/setup/v1/locations/{id}/email/templates', params] as const
}

export function useGetSetupV1LocationsIdEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsIdEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1LocationsIdEmailTemplatesKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates', 'POST'] as const
}

export function usePostSetupV1LocationsIdEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsIdEmailTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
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
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdEmailTemplatesMasterKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
) {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', params] as const
}

export function useGetSetupV1LocationsIdEmailTemplatesMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesMasterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsIdEmailTemplatesMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesMasterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1LocationsIdEmailTemplatesMasterKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', 'POST'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsIdEmailTemplatesMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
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
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.master.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdEmailTemplatesMasterKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/master', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdEmailTemplatesMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['email']['templates']['master']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates.master.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdEmailTemplatesTemplateNameKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0],
) {
  return [
    'setup',
    '/setup/v1/locations/{id}/email/templates/{templateName}',
    params,
    params2,
  ] as const
}

export function useGetSetupV1LocationsIdEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesTemplateNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsIdEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdEmailTemplatesTemplateNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameKey() {
  return ['setup', '/setup/v1/locations/{id}/email/templates/{templateName}', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['email']['templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdEmailTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['email']['templates']>['delete']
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
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .email.templates(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1LocationsIdGoogleServiceAccountKey() {
  return ['setup', '/setup/v1/locations/{id}/google/service/account', 'POST'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsIdGoogleServiceAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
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
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .google.service.account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdGoogleServiceAccountKey() {
  return ['setup', '/setup/v1/locations/{id}/google/service/account', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdGoogleServiceAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['google']['service']['account']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .google.service.account.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1LocationsIdHolidaysHolidayIdClosedKey() {
  return ['setup', '/setup/v1/locations/{id}/holidays/{holidayId}/{closed}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['holidays']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1LocationsIdHolidaysHolidayIdClosedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.setup.v1.locations>['holidays']>>['put']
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
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .holidays(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1LocationsIdRecoverKey() {
  return ['setup', '/setup/v1/locations/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1LocationsIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1LocationsIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.locations>['recover']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1LocationsIdServicesKey(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/locations/{id}/services', params, keyArgs] as const
}

export function useGetSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1LocationsIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.locations(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1LocationsIdServicesKey() {
  return ['setup', '/setup/v1/locations/{id}/services', 'POST'] as const
}

export function usePostSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['services']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1LocationsIdServicesKey() {
  return ['setup', '/setup/v1/locations/{id}/services', 'DELETE'] as const
}

export function useDeleteSetupV1LocationsIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1LocationsIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.locations>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['services']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .services.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1LocationsIdSettingsScopeSettingsScopeKey() {
  return ['setup', '/setup/v1/locations/{id}/settings/scope/{settingsScope}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1LocationsIdSettingsScopeSettingsScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.setup.v1.locations>['settings']['scope']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .settings.scope(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1LocationsIdUploadimageKey() {
  return ['setup', '/setup/v1/locations/{id}/uploadimage', 'POST'] as const
}

export function usePostSetupV1LocationsIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1LocationsIdUploadimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.locations>['uploadimage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .locations(params)
          .uploadimage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcegroupsKey(
  options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resourcegroups', keyArgs] as const
}

export function useGetSetupV1Resourcegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resourcegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Resourcegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resourcegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resourcegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resourcegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ResourcegroupsKey() {
  return ['setup', '/setup/v1/resourcegroups', 'POST'] as const
}

export function usePostSetupV1Resourcegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.resourcegroups.post>[0]
      options?: Parameters<typeof client.setup.v1.resourcegroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcegroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resourcegroups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.resourcegroups.post>[0]
        options?: Parameters<typeof client.setup.v1.resourcegroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.resourcegroups.post>[0]
            options?: Parameters<typeof client.setup.v1.resourcegroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resourcegroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcegroupsIdKey(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
) {
  return ['setup', '/setup/v1/resourcegroups/{id}', params] as const
}

export function useGetSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resourcegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resourcegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ResourcegroupsIdKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}', 'PUT'] as const
}

export function usePutSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcegroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resourcegroups(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcegroupsIdKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcegroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resourcegroups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ResourcegroupsIdRecoverKey() {
  return ['setup', '/setup/v1/resourcegroups/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1ResourcegroupsIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resourcegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcegroupsIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resourcegroups>['recover']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resourcegroups(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesKey(
  options?: Parameters<typeof client.setup.v1.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources', keyArgs] as const
}

export function useGetSetupV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.resources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.resources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ResourcesKey() {
  return ['setup', '/setup/v1/resources', 'POST'] as const
}

export function usePostSetupV1Resources<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.resources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.resources.post>[0]
      options?: Parameters<typeof client.setup.v1.resources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.resources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.resources.post>[0]
        options?: Parameters<typeof client.setup.v1.resources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.resources.post>[0]
            options?: Parameters<typeof client.setup.v1.resources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesAllocationsIdKey(
  params: Parameters<typeof client.setup.v1.resources.allocations>[0],
) {
  return ['setup', '/setup/v1/resources/allocations/{id}', params] as const
}

export function useGetSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ResourcesAllocationsIdKey() {
  return ['setup', '/setup/v1/resources/allocations/{id}', 'PUT'] as const
}

export function usePutSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesAllocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources
          .allocations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcesAllocationsIdKey() {
  return ['setup', '/setup/v1/resources/allocations/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcesAllocationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcesAllocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources.allocations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources.allocations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources
          .allocations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ResourcesBlockIdKey() {
  return ['setup', '/setup/v1/resources/block/{id}', 'PUT'] as const
}

export function usePutSetupV1ResourcesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources
          .block(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcesBlockIdKey() {
  return ['setup', '/setup/v1/resources/block/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcesBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources.block>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources
          .block(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesBlocksIdKey(
  params: Parameters<typeof client.setup.v1.resources.blocks>[0],
) {
  return ['setup', '/setup/v1/resources/blocks/{id}', params] as const
}

export function useGetSetupV1ResourcesBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ResourcesBulkKey() {
  return ['setup', '/setup/v1/resources/bulk', 'PUT'] as const
}

export function usePutSetupV1ResourcesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.resources.bulk.put>[0]
      options?: Parameters<typeof client.setup.v1.resources.bulk.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resources.bulk.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.resources.bulk.put>[0]
        options?: Parameters<typeof client.setup.v1.resources.bulk.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.resources.bulk.put>[0]
            options?: Parameters<typeof client.setup.v1.resources.bulk.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources.bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ResourcesBulkKey() {
  return ['setup', '/setup/v1/resources/bulk', 'POST'] as const
}

export function usePostSetupV1ResourcesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.resources.bulk.post>[0]
      options?: Parameters<typeof client.setup.v1.resources.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resources.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.resources.bulk.post>[0]
        options?: Parameters<typeof client.setup.v1.resources.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.resources.bulk.post>[0]
            options?: Parameters<typeof client.setup.v1.resources.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesTimezonesKey() {
  return ['setup', '/setup/v1/resources/timezones'] as const
}

export function useGetSetupV1ResourcesTimezones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resources.timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesTimezonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesTimezones<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.resources.timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesTimezonesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.resources.timezones.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}', params, keyArgs] as const
}

export function useGetSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ResourcesIdKey() {
  return ['setup', '/setup/v1/resources/{id}', 'PUT'] as const
}

export function usePutSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.resources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcesIdKey() {
  return ['setup', '/setup/v1/resources/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdAllocationsKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}/allocations', params, keyArgs] as const
}

export function useGetSetupV1ResourcesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ResourcesIdAllocationsKey() {
  return ['setup', '/setup/v1/resources/{id}/allocations', 'POST'] as const
}

export function usePostSetupV1ResourcesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesIdAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['allocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['allocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .allocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdAvailabilityKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
) {
  return ['setup', '/setup/v1/resources/{id}/availability', params] as const
}

export function useGetSetupV1ResourcesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdAvailabilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .availability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdAvailabilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .availability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ResourcesIdAvailabilityKey() {
  return ['setup', '/setup/v1/resources/{id}/availability', 'PUT'] as const
}

export function usePutSetupV1ResourcesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesIdAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['availability']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['availability']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['availability']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .availability.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ResourcesIdBlockKey() {
  return ['setup', '/setup/v1/resources/{id}/block', 'POST'] as const
}

export function usePostSetupV1ResourcesIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesIdBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdBlocksKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/resources/{id}/blocks', params, keyArgs] as const
}

export function useGetSetupV1ResourcesIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.resources(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'setup',
    '/setup/v1/resources/{id}/calendar/auth/google/{googleEmailAddress}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress<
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
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .calendar.auth.google(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddress<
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
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdCalendarAuthGoogleGoogleEmailAddressKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['google']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .calendar.auth.google(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressKey(
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'setup',
    '/setup/v1/resources/{id}/calendar/auth/outlook/{outlookEmailAddress}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress<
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
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .calendar.auth.outlook(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddress<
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
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<
    ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
  >[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ResourcesIdCalendarAuthOutlookOutlookEmailAddressKey(
            params,
            params2,
            clientOptions,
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
              ReturnType<typeof client.setup.v1.resources>['calendar']['auth']['outlook']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .calendar.auth.outlook(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcesIdDeleteimageKey() {
  return ['setup', '/setup/v1/resources/{id}/deleteimage', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcesIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcesIdDeleteimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['deleteimage']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .deleteimage.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ResourcesIdReassignAppointmentsResourceIdKey() {
  return ['setup', '/setup/v1/resources/{id}/reassign/appointments/{resourceId}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  params2: Parameters<ReturnType<typeof client.setup.v1.resources>['reassign']['appointments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesIdReassignAppointmentsResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .reassign.appointments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ResourcesIdRecoverKey() {
  return ['setup', '/setup/v1/resources/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1ResourcesIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['recover']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ResourcesIdServicesKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'PUT'] as const
}

export function usePutSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ResourcesIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .services.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ResourcesIdServicesKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'POST'] as const
}

export function usePostSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['services']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ResourcesIdServicesKey() {
  return ['setup', '/setup/v1/resources/{id}/services', 'DELETE'] as const
}

export function useDeleteSetupV1ResourcesIdServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ResourcesIdServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['services']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.resources>['services']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['services']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .services.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ResourcesIdUploadimageKey() {
  return ['setup', '/setup/v1/resources/{id}/uploadimage', 'POST'] as const
}

export function usePostSetupV1ResourcesIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ResourcesIdUploadimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.resources>['uploadimage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .resources(params)
          .uploadimage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicegroupsKey(
  options?: Parameters<typeof client.setup.v1.servicegroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/servicegroups', keyArgs] as const
}

export function useGetSetupV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.servicegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.servicegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.servicegroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicegroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.servicegroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.servicegroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ServicegroupsKey() {
  return ['setup', '/setup/v1/servicegroups', 'POST'] as const
}

export function usePostSetupV1Servicegroups<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.servicegroups.post>[0]
      options?: Parameters<typeof client.setup.v1.servicegroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicegroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.servicegroups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.servicegroups.post>[0]
        options?: Parameters<typeof client.setup.v1.servicegroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.servicegroups.post>[0]
            options?: Parameters<typeof client.setup.v1.servicegroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.servicegroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicegroupsIdKey(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
) {
  return ['setup', '/setup/v1/servicegroups/{id}', params] as const
}

export function useGetSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.servicegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicegroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.servicegroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ServicegroupsIdKey() {
  return ['setup', '/setup/v1/servicegroups/{id}', 'PUT'] as const
}

export function usePutSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicegroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .servicegroups(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ServicegroupsIdKey() {
  return ['setup', '/setup/v1/servicegroups/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ServicegroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicegroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .servicegroups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ServicegroupsIdRecoverKey() {
  return ['setup', '/setup/v1/servicegroups/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1ServicegroupsIdRecover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.servicegroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicegroupsIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.servicegroups>['recover']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .servicegroups(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesKey(
  options?: Parameters<typeof client.setup.v1.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services', keyArgs] as const
}

export function useGetSetupV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setup.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.setup.v1.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setup.v1.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ServicesKey() {
  return ['setup', '/setup/v1/services', 'POST'] as const
}

export function usePostSetupV1Services<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.v1.services.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setup.v1.services.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.services.post>[0]
      options?: Parameters<typeof client.setup.v1.services.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setup.v1.services.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.services.post>[0]
        options?: Parameters<typeof client.setup.v1.services.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.services.post>[0]
            options?: Parameters<typeof client.setup.v1.services.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesAllocationsIdKey(
  params: Parameters<typeof client.setup.v1.services.allocations>[0],
) {
  return ['setup', '/setup/v1/services/allocations/{id}', params] as const
}

export function useGetSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.allocations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesAllocationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services
          .allocations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ServicesAllocationsIdKey() {
  return ['setup', '/setup/v1/services/allocations/{id}', 'PUT'] as const
}

export function usePutSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicesAllocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services
          .allocations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ServicesAllocationsIdKey() {
  return ['setup', '/setup/v1/services/allocations/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ServicesAllocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.allocations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicesAllocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.allocations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.allocations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services.allocations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services
          .allocations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ServicesBlockIdKey() {
  return ['setup', '/setup/v1/services/block/{id}', 'PUT'] as const
}

export function usePutSetupV1ServicesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicesBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services
          .block(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ServicesBlockIdKey() {
  return ['setup', '/setup/v1/services/block/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ServicesBlockId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.block>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicesBlockIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.block>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.block>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services
          .block(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesBlocksIdKey(
  params: Parameters<typeof client.setup.v1.services.blocks>[0],
) {
  return ['setup', '/setup/v1/services/blocks/{id}', params] as const
}

export function useGetSetupV1ServicesBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesBlocksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.blocks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services.blocks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesBlocksIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.blocks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services.blocks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ServicesCalendarKey() {
  return ['setup', '/setup/v1/services/calendar', 'POST'] as const
}

export function usePostSetupV1ServicesCalendar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.setup.v1.services.calendar.post>[0]
      options?: Parameters<typeof client.setup.v1.services.calendar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesCalendarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.setup.v1.services.calendar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.setup.v1.services.calendar.post>[0]
        options?: Parameters<typeof client.setup.v1.services.calendar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.setup.v1.services.calendar.post>[0]
            options?: Parameters<typeof client.setup.v1.services.calendar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services.calendar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ServicesCalendarIdKey() {
  return ['setup', '/setup/v1/services/calendar/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ServicesCalendarId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services.calendar>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicesCalendarIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services.calendar>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services.calendar>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services
          .calendar(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdKey(params: Parameters<typeof client.setup.v1.services>[0]) {
  return ['setup', '/setup/v1/services/{id}', params] as const
}

export function useGetSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ServicesIdKey() {
  return ['setup', '/setup/v1/services/{id}', 'PUT'] as const
}

export function usePutSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSetupV1ServicesIdKey() {
  return ['setup', '/setup/v1/services/{id}', 'DELETE'] as const
}

export function useDeleteSetupV1ServicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1.services(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdAllocationsKey(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/allocations', params, keyArgs] as const
}

export function useGetSetupV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .services(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdAllocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .services(params)
          .allocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ServicesIdAllocationsKey() {
  return ['setup', '/setup/v1/services/{id}/allocations', 'POST'] as const
}

export function usePostSetupV1ServicesIdAllocations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesIdAllocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['allocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['allocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .allocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ServicesIdAllocationsBulkKey() {
  return ['setup', '/setup/v1/services/{id}/allocations/bulk', 'POST'] as const
}

export function usePostSetupV1ServicesIdAllocationsBulk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesIdAllocationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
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
              ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['allocations']['bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .allocations.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdAvailabilityKey(
  params: Parameters<typeof client.setup.v1.services>[0],
) {
  return ['setup', '/setup/v1/services/{id}/availability', params] as const
}

export function useGetSetupV1ServicesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdAvailabilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .services(params)
          .availability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdAvailabilityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1
          .services(params)
          .availability.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSetupV1ServicesIdAvailabilityKey() {
  return ['setup', '/setup/v1/services/{id}/availability', 'PUT'] as const
}

export function usePutSetupV1ServicesIdAvailability<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicesIdAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['availability']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['availability']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['availability']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .availability.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetupV1ServicesIdBlockKey() {
  return ['setup', '/setup/v1/services/{id}/block', 'POST'] as const
}

export function usePostSetupV1ServicesIdBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesIdBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdBlocksKey(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/blocks', params, keyArgs] as const
}

export function useGetSetupV1ServicesIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesIdBlocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['blocks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdBlocksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['blocks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).blocks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdCalendarKey(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/calendar', params, keyArgs] as const
}

export function useGetSetupV1ServicesIdCalendar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdCalendarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).calendar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesIdCalendar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['calendar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdCalendarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['calendar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).calendar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSetupV1ServicesIdDeleteimageKey() {
  return ['setup', '/setup/v1/services/{id}/deleteimage', 'DELETE'] as const
}

export function useDeleteSetupV1ServicesIdDeleteimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSetupV1ServicesIdDeleteimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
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
            body?: Parameters<
              ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['deleteimage']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .deleteimage.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSetupV1ServicesIdRecoverKey() {
  return ['setup', '/setup/v1/services/{id}/recover', 'PUT'] as const
}

export function usePutSetupV1ServicesIdRecover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSetupV1ServicesIdRecoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['recover']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[0]
            options?: Parameters<ReturnType<typeof client.setup.v1.services>['recover']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .recover.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSetupV1ServicesIdResourcesKey(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setup', '/setup/v1/services/{id}/resources', params, keyArgs] as const
}

export function useGetSetupV1ServicesIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetupV1ServicesIdResources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.setup.v1.services>['resources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetupV1ServicesIdResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setup.v1.services(params).resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSetupV1ServicesIdUploadimageKey() {
  return ['setup', '/setup/v1/services/{id}/uploadimage', 'POST'] as const
}

export function usePostSetupV1ServicesIdUploadimage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.setup.v1.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetupV1ServicesIdUploadimageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.setup.v1.services>['uploadimage']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.setup.v1.services>['uploadimage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.setup.v1
          .services(params)
          .uploadimage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
