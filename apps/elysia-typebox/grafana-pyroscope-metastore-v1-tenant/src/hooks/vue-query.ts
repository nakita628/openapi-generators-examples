import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getMetastoreV1TenantServiceKey() {
  return ['metastore.v1.TenantService'] as const
}

export function getPostMetastoreV1TenantServiceDeleteTenantMutationKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/DeleteTenant', 'POST'] as const
}

export function getPostMetastoreV1TenantServiceDeleteTenantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1TenantServiceDeleteTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.TenantService'].DeleteTenant.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1TenantServiceDeleteTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']
            >[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['DeleteTenant']['post']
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
  const mutationDefaults = getPostMetastoreV1TenantServiceDeleteTenantMutationOptions<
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

export function getPostMetastoreV1TenantServiceGetTenantMutationKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/GetTenant', 'POST'] as const
}

export function getPostMetastoreV1TenantServiceGetTenantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1TenantServiceGetTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.TenantService'].GetTenant.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1TenantServiceGetTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenant']['post']>[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['GetTenant']['post']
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
  const mutationDefaults = getPostMetastoreV1TenantServiceGetTenantMutationOptions<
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

export function getPostMetastoreV1TenantServiceGetTenantsMutationKey() {
  return ['metastore.v1.TenantService', '/metastore.v1.TenantService/GetTenants', 'POST'] as const
}

export function getPostMetastoreV1TenantServiceGetTenantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[0]
      options: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetastoreV1TenantServiceGetTenantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metastore.v1.TenantService'].GetTenants.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetastoreV1TenantServiceGetTenants<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['metastore.v1.TenantService']['GetTenants']['post']>[0]
            options: Parameters<
              (typeof client)['metastore.v1.TenantService']['GetTenants']['post']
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
  const mutationDefaults = getPostMetastoreV1TenantServiceGetTenantsMutationOptions<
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
