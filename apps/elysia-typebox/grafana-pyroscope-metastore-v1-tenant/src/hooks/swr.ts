import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMetastoreV1TenantServiceKey() {
  return ['metastore.v1.TenantService'] as const
}

export function getPostMetastoreV1TenantServiceDeleteTenantKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/DeleteTenant', 'POST'] as const
}

export function usePostMetastoreV1TenantServiceDeleteTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1TenantServiceDeleteTenantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>[0]
        options: Parameters<
          (typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']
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
              (typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.TenantService'].DeleteTenant.post(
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

export function getPostMetastoreV1TenantServiceGetTenantKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/GetTenant', 'POST'] as const
}

export function usePostMetastoreV1TenantServiceGetTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1TenantServiceGetTenantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[0]
        options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['GetTenant']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.TenantService'].GetTenant.post(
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

export function getPostMetastoreV1TenantServiceGetTenantsKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/GetTenants', 'POST'] as const
}

export function usePostMetastoreV1TenantServiceGetTenants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetastoreV1TenantServiceGetTenantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[0]
        options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['GetTenants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['metastore.v1.TenantService'].GetTenants.post(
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
