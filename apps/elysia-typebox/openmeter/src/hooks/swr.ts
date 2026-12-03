import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1AddonsKey(options?: Parameters<typeof client.api.v1.addons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/addons', keyArgs] as const
}

export function useGetApiV1Addons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AddonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Addons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AddonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AddonsKey() {
  return ['api', '/api/v1/addons', 'POST'] as const
}

export function usePostApiV1Addons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.addons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.addons.post>[0]
      options?: Parameters<typeof client.api.v1.addons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.addons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.addons.post>[0]
        options?: Parameters<typeof client.api.v1.addons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.addons.post>[0]
            options?: Parameters<typeof client.api.v1.addons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AddonsAddonIdKey(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/addons/{addonId}', params, keyArgs] as const
}

export function useGetApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AddonsAddonIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AddonsAddonIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AddonsAddonIdKey() {
  return ['api', '/api/v1/addons/{addonId}', 'PUT'] as const
}

export function usePutApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.addons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AddonsAddonIdKey() {
  return ['api', '/api/v1/addons/{addonId}', 'DELETE'] as const
}

export function useDeleteApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AddonsAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.addons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AddonsAddonIdArchiveKey() {
  return ['api', '/api/v1/addons/{addonId}/archive', 'POST'] as const
}

export function usePostApiV1AddonsAddonIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AddonsAddonIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .addons(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AddonsAddonIdPublishKey() {
  return ['api', '/api/v1/addons/{addonId}/publish', 'POST'] as const
}

export function usePostApiV1AddonsAddonIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AddonsAddonIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .addons(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppsKey(options?: Parameters<typeof client.api.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apps', keyArgs] as const
}

export function useGetApiV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/draft/synchronized', 'POST'] as const
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['draft']['synchronized']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1.apps)['custom-invoicing']
            >['draft']['synchronized']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['draft']['synchronized']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['draft']['synchronized']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1.apps)['custom-invoicing']
            >['draft']['synchronized']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['draft']['synchronized']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['draft']['synchronized']['post']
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
                (typeof client.api.v1.apps)['custom-invoicing']
              >['draft']['synchronized']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['draft']['synchronized']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps['custom-invoicing'](
          params,
        ).draft.synchronized.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/issuing/synchronized', 'POST'] as const
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1.apps)['custom-invoicing']
        >['issuing']['synchronized']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1.apps)['custom-invoicing']
            >['issuing']['synchronized']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['issuing']['synchronized']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['issuing']['synchronized']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.api.v1.apps)['custom-invoicing']
            >['issuing']['synchronized']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['issuing']['synchronized']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['issuing']['synchronized']['post']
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
                (typeof client.api.v1.apps)['custom-invoicing']
              >['issuing']['synchronized']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['issuing']['synchronized']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps['custom-invoicing'](
          params,
        ).issuing.synchronized.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/payment/status', 'POST'] as const
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdPaymentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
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
                (typeof client.api.v1.apps)['custom-invoicing']
              >['payment']['status']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['payment']['status']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps['custom-invoicing'](
          params,
        ).payment.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppsIdKey(params: Parameters<typeof client.api.v1.apps>[0]) {
  return ['api', '/api/v1/apps/{id}', params] as const
}

export function useGetApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1AppsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1AppsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppsIdKey() {
  return ['api', '/api/v1/apps/{id}', 'PUT'] as const
}

export function usePutApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppsIdKey() {
  return ['api', '/api/v1/apps/{id}', 'DELETE'] as const
}

export function useDeleteApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.apps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1AppsIdStripeApiKeyKey() {
  return ['api', '/api/v1/apps/{id}/stripe/api-key', 'PUT'] as const
}

export function usePutApiV1AppsIdStripeApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppsIdStripeApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apps(params)
          .stripe['api-key'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppsIdStripeWebhookKey() {
  return ['api', '/api/v1/apps/{id}/stripe/webhook', 'POST'] as const
}

export function usePostApiV1AppsIdStripeWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppsIdStripeWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .apps(params)
          .stripe.webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BillingCustomersKey(
  options?: Parameters<typeof client.api.v1.billing.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/customers', keyArgs] as const
}

export function useGetApiV1BillingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingCustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BillingCustomersCustomerIdKey(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/customers/{customerId}', params, keyArgs] as const
}

export function useGetApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingCustomersCustomerIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BillingCustomersCustomerIdKey() {
  return ['api', '/api/v1/billing/customers/{customerId}', 'PUT'] as const
}

export function usePutApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BillingCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .customers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BillingCustomersCustomerIdKey() {
  return ['api', '/api/v1/billing/customers/{customerId}', 'DELETE'] as const
}

export function useDeleteApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BillingCustomersCustomerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .customers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesKey() {
  return ['api', '/api/v1/billing/customers/{customerId}/invoices/pending-lines', 'POST'] as const
}

export function usePostApiV1BillingCustomersCustomerIdInvoicesPendingLines<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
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
                typeof client.api.v1.billing.customers
              >['invoices']['pending-lines']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.billing.customers
              >['invoices']['pending-lines']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .customers(params)
          .invoices['pending-lines'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingCustomersCustomerIdInvoicesSimulateKey() {
  return ['api', '/api/v1/billing/customers/{customerId}/invoices/simulate', 'POST'] as const
}

export function usePostApiV1BillingCustomersCustomerIdInvoicesSimulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingCustomersCustomerIdInvoicesSimulateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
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
              ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .customers(params)
          .invoices.simulate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BillingInvoicesKey(
  options?: Parameters<typeof client.api.v1.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/invoices', keyArgs] as const
}

export function useGetApiV1BillingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceKey() {
  return ['api', '/api/v1/billing/invoices/invoice', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[0]
      options?: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[0]
        options?: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[0]
            options?: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing.invoices.invoice.post(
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

export function getGetApiV1BillingInvoicesInvoiceIdKey(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/invoices/{invoiceId}', params, keyArgs] as const
}

export function useGetApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingInvoicesInvoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingInvoicesInvoiceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BillingInvoicesInvoiceIdKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}', 'PUT'] as const
}

export function usePutApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BillingInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BillingInvoicesInvoiceIdKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}', 'DELETE'] as const
}

export function useDeleteApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BillingInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdAdvanceKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/advance', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdAdvance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdAdvanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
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
              ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .advance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdApproveKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/approve', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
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
              ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdRetryKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/retry', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/snapshot-quantities', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdSnapshotQuantities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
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
              ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          ['snapshot-quantities'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/taxes/recalculate', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdTaxesRecalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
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
              ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .taxes.recalculate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BillingInvoicesInvoiceIdVoidKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/void', 'POST'] as const
}

export function usePostApiV1BillingInvoicesInvoiceIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingInvoicesInvoiceIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['void']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .invoices(params)
          .void.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BillingProfilesKey(
  options?: Parameters<typeof client.api.v1.billing.profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/profiles', keyArgs] as const
}

export function useGetApiV1BillingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.billing.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BillingProfilesKey() {
  return ['api', '/api/v1/billing/profiles', 'POST'] as const
}

export function usePostApiV1BillingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.billing.profiles.post>[0]
      options?: Parameters<typeof client.api.v1.billing.profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BillingProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.billing.profiles.post>[0]
        options?: Parameters<typeof client.api.v1.billing.profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.billing.profiles.post>[0]
            options?: Parameters<typeof client.api.v1.billing.profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing.profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BillingProfilesIdKey(
  params: Parameters<typeof client.api.v1.billing.profiles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/profiles/{id}', params, keyArgs] as const
}

export function useGetApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingProfilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BillingProfilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.billing.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BillingProfilesIdKey() {
  return ['api', '/api/v1/billing/profiles/{id}', 'PUT'] as const
}

export function usePutApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BillingProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .profiles(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BillingProfilesIdKey() {
  return ['api', '/api/v1/billing/profiles/{id}', 'DELETE'] as const
}

export function useDeleteApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.billing.profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BillingProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.billing
          .profiles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomersKey(
  options?: Parameters<typeof client.api.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers', keyArgs] as const
}

export function useGetApiV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.customers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CustomersKey() {
  return ['api', '/api/v1/customers', 'POST'] as const
}

export function usePostApiV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.customers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.customers.post>[0]
      options?: Parameters<typeof client.api.v1.customers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.customers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.customers.post>[0]
        options?: Parameters<typeof client.api.v1.customers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.customers.post>[0]
            options?: Parameters<typeof client.api.v1.customers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.customers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeyKey(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers/{customerIdOrKey}', params, keyArgs] as const
}

export function useGetApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CustomersCustomerIdOrKeyKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}', 'PUT'] as const
}

export function usePutApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CustomersCustomerIdOrKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.customers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CustomersCustomerIdOrKeyKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}', 'DELETE'] as const
}

export function useDeleteApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CustomersCustomerIdOrKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.customers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeyAccessKey(
  params: Parameters<typeof client.api.v1.customers>[0],
) {
  return ['api', '/api/v1/customers/{customerIdOrKey}/access', params] as const
}

export function useGetApiV1CustomersCustomerIdOrKeyAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKeyAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeyAppsKey(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps', params, keyArgs] as const
}

export function useGetApiV1CustomersCustomerIdOrKeyApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKeyApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CustomersCustomerIdOrKeyAppsKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps', 'PUT'] as const
}

export function usePutApiV1CustomersCustomerIdOrKeyApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CustomersCustomerIdOrKeyAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .customers(params)
          .apps.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps/{appId}', 'DELETE'] as const
}

export function useDeleteApiV1CustomersCustomerIdOrKeyAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.customers>['apps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .customers(params)
          .apps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueKey(
  params: Parameters<typeof client.api.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/customers/{customerIdOrKey}/entitlements/{featureKey}/value',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .customers(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .customers(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeyStripeKey(
  params: Parameters<typeof client.api.v1.customers>[0],
) {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe', params] as const
}

export function useGetApiV1CustomersCustomerIdOrKeyStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyStripeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKeyStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeyStripeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.customers(params).stripe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CustomersCustomerIdOrKeyStripeKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe', 'PUT'] as const
}

export function usePutApiV1CustomersCustomerIdOrKeyStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CustomersCustomerIdOrKeyStripeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .customers(params)
          .stripe.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CustomersCustomerIdOrKeyStripePortalKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe/portal', 'POST'] as const
}

export function usePostApiV1CustomersCustomerIdOrKeyStripePortal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CustomersCustomerIdOrKeyStripePortalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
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
              ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .customers(params)
          .stripe.portal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CustomersCustomerIdOrKeySubscriptionsKey(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers/{customerIdOrKey}/subscriptions', params, keyArgs] as const
}

export function useGetApiV1CustomersCustomerIdOrKeySubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeySubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .customers(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CustomersCustomerIdOrKeySubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CustomersCustomerIdOrKeySubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .customers(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DebugMetricsKey() {
  return ['api', '/api/v1/debug/metrics'] as const
}

export function useGetApiV1DebugMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.debug.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1DebugMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.debug.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DebugMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.debug.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1DebugMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.debug.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EntitlementsKey(
  options?: Parameters<typeof client.api.v1.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/entitlements', keyArgs] as const
}

export function useGetApiV1Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EntitlementsEntitlementIdKey(
  params: Parameters<typeof client.api.v1.entitlements>[0],
) {
  return ['api', '/api/v1/entitlements/{entitlementId}', params] as const
}

export function useGetApiV1EntitlementsEntitlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.entitlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.entitlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EntitlementsEntitlementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.entitlements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EntitlementsEntitlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.entitlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.entitlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EntitlementsEntitlementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.entitlements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EventsKey(options?: Parameters<typeof client.api.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/events', keyArgs] as const
}

export function useGetApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EventsKey() {
  return ['api', '/api/v1/events', 'POST'] as const
}

export function usePostApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.events.post>[0]
      options?: Parameters<typeof client.api.v1.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.events.post>[0]
        options?: Parameters<typeof client.api.v1.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.events.post>[0]
            options?: Parameters<typeof client.api.v1.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FeaturesKey(options?: Parameters<typeof client.api.v1.features.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/features', keyArgs] as const
}

export function useGetApiV1Features<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Features<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1FeaturesKey() {
  return ['api', '/api/v1/features', 'POST'] as const
}

export function usePostApiV1Features<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.features.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.features.post>[0]
      options?: Parameters<typeof client.api.v1.features.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.features.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.features.post>[0]
        options?: Parameters<typeof client.api.v1.features.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.features.post>[0]
            options?: Parameters<typeof client.api.v1.features.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.features.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1FeaturesFeatureIdKey(
  params: Parameters<typeof client.api.v1.features>[0],
) {
  return ['api', '/api/v1/features/{featureId}', params] as const
}

export function useGetApiV1FeaturesFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturesFeatureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FeaturesFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FeaturesFeatureIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1FeaturesFeatureIdKey() {
  return ['api', '/api/v1/features/{featureId}', 'DELETE'] as const
}

export function useDeleteApiV1FeaturesFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1FeaturesFeatureIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.features(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GrantsKey(options?: Parameters<typeof client.api.v1.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/grants', keyArgs] as const
}

export function useGetApiV1Grants<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.grants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.grants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Grants<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.grants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.grants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1GrantsGrantIdKey() {
  return ['api', '/api/v1/grants/{grantId}', 'DELETE'] as const
}

export function useDeleteApiV1GrantsGrantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.grants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GrantsGrantIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.grants(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InfoCurrenciesKey() {
  return ['api', '/api/v1/info/currencies'] as const
}

export function useGetApiV1InfoCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.info.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InfoCurrenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InfoCurrencies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.info.currencies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InfoCurrenciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.currencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InfoProgressIdKey(
  params: Parameters<typeof client.api.v1.info.progress>[0],
) {
  return ['api', '/api/v1/info/progress/{id}', params] as const
}

export function useGetApiV1InfoProgressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.info.progress>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.info.progress>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InfoProgressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.progress(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InfoProgressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.info.progress>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.info.progress>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InfoProgressIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.info.progress(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MarketplaceListingsKey(
  options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/marketplace/listings', keyArgs] as const
}

export function useGetApiV1MarketplaceListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace.listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MarketplaceListings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace.listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MarketplaceListingsTypeKey(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
) {
  return ['api', '/api/v1/marketplace/listings/{type}', params] as const
}

export function useGetApiV1MarketplaceListingsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.marketplace.listings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace.listings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MarketplaceListingsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.marketplace.listings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace.listings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MarketplaceListingsTypeInstallKey() {
  return ['api', '/api/v1/marketplace/listings/{type}/install', 'POST'] as const
}

export function usePostApiV1MarketplaceListingsTypeInstall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MarketplaceListingsTypeInstallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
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
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1MarketplaceListingsTypeInstallApikeyKey() {
  return ['api', '/api/v1/marketplace/listings/{type}/install/apikey', 'POST'] as const
}

export function usePostApiV1MarketplaceListingsTypeInstallApikey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MarketplaceListingsTypeInstallApikeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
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
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.apikey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MarketplaceListingsTypeInstallOauth2Key(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
) {
  return ['api', '/api/v1/marketplace/listings/{type}/install/oauth2', params] as const
}

export function useGetApiV1MarketplaceListingsTypeInstallOauth2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeInstallOauth2Key(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MarketplaceListingsTypeInstallOauth2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeInstallOauth2Key(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MarketplaceListingsTypeInstallOauth2AuthorizeKey(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/marketplace/listings/{type}/install/oauth2/authorize',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV1MarketplaceListingsTypeInstallOauth2Authorize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.marketplace.listings
        >['install']['oauth2']['authorize']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.marketplace.listings
            >['install']['oauth2']['authorize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeInstallOauth2AuthorizeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.marketplace.listings
            >['install']['oauth2']['authorize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.oauth2.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MarketplaceListingsTypeInstallOauth2Authorize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.marketplace.listings
        >['install']['oauth2']['authorize']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.marketplace.listings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.marketplace.listings
            >['install']['oauth2']['authorize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MarketplaceListingsTypeInstallOauth2AuthorizeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v1.marketplace.listings
            >['install']['oauth2']['authorize']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.marketplace
          .listings(params)
          .install.oauth2.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MetersKey(options?: Parameters<typeof client.api.v1.meters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters', keyArgs] as const
}

export function useGetApiV1Meters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.meters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Meters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.meters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MetersKey() {
  return ['api', '/api/v1/meters', 'POST'] as const
}

export function usePostApiV1Meters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.meters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.meters.post>[0]
      options?: Parameters<typeof client.api.v1.meters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MetersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.meters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.meters.post>[0]
        options?: Parameters<typeof client.api.v1.meters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.meters.post>[0]
            options?: Parameters<typeof client.api.v1.meters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.meters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MetersMeterIdOrSlugKey(
  params: Parameters<typeof client.api.v1.meters>[0],
) {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', params] as const
}

export function useGetApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1MetersMeterIdOrSlugKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', 'PUT'] as const
}

export function usePutApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1MetersMeterIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.meters(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1MetersMeterIdOrSlugKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', 'DELETE'] as const
}

export function useDeleteApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1MetersMeterIdOrSlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.meters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesKey(
  params: Parameters<typeof client.api.v1.meters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/meters/{meterIdOrSlug}/group-by/{groupByKey}/values',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .meters(params)
          ['group-by'](params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .meters(params)
          ['group-by'](params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MetersMeterIdOrSlugQueryKey(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters/{meterIdOrSlug}/query', params, keyArgs] as const
}

export function useGetApiV1MetersMeterIdOrSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MetersMeterIdOrSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MetersMeterIdOrSlugQueryKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}/query', 'POST'] as const
}

export function usePostApiV1MetersMeterIdOrSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MetersMeterIdOrSlugQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.meters(params).query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MetersMeterIdOrSlugSubjectsKey(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters/{meterIdOrSlug}/subjects', params, keyArgs] as const
}

export function useGetApiV1MetersMeterIdOrSlugSubjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugSubjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MetersMeterIdOrSlugSubjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MetersMeterIdOrSlugSubjectsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.meters(params).subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NotificationChannelsKey(
  options?: Parameters<typeof client.api.v1.notification.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/channels', keyArgs] as const
}

export function useGetApiV1NotificationChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NotificationChannelsKey() {
  return ['api', '/api/v1/notification/channels', 'POST'] as const
}

export function usePostApiV1NotificationChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.notification.channels.post>[0]
      options?: Parameters<typeof client.api.v1.notification.channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.notification.channels.post>[0]
        options?: Parameters<typeof client.api.v1.notification.channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.notification.channels.post>[0]
            options?: Parameters<typeof client.api.v1.notification.channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification.channels.post(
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

export function getGetApiV1NotificationChannelsChannelIdKey(
  params: Parameters<typeof client.api.v1.notification.channels>[0],
) {
  return ['api', '/api/v1/notification/channels/{channelId}', params] as const
}

export function useGetApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NotificationChannelsChannelIdKey() {
  return ['api', '/api/v1/notification/channels/{channelId}', 'PUT'] as const
}

export function usePutApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NotificationChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .channels(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NotificationChannelsChannelIdKey() {
  return ['api', '/api/v1/notification/channels/{channelId}', 'DELETE'] as const
}

export function useDeleteApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NotificationChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.channels>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .channels(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NotificationEventsKey(
  options?: Parameters<typeof client.api.v1.notification.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/events', keyArgs] as const
}

export function useGetApiV1NotificationEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.events.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NotificationEventsEventIdKey(
  params: Parameters<typeof client.api.v1.notification.events>[0],
) {
  return ['api', '/api/v1/notification/events/{eventId}', params] as const
}

export function useGetApiV1NotificationEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationEventsEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationEventsEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NotificationEventsEventIdResendKey() {
  return ['api', '/api/v1/notification/events/{eventId}/resend', 'POST'] as const
}

export function usePostApiV1NotificationEventsEventIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.notification.events>['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationEventsEventIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.notification.events>['resend']['post']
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
              ReturnType<typeof client.api.v1.notification.events>['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.events>['resend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .events(params)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NotificationRulesKey(
  options?: Parameters<typeof client.api.v1.notification.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/rules', keyArgs] as const
}

export function useGetApiV1NotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.notification.rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1NotificationRulesKey() {
  return ['api', '/api/v1/notification/rules', 'POST'] as const
}

export function usePostApiV1NotificationRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.notification.rules.post>[0]
      options?: Parameters<typeof client.api.v1.notification.rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.notification.rules.post>[0]
        options?: Parameters<typeof client.api.v1.notification.rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.notification.rules.post>[0]
            options?: Parameters<typeof client.api.v1.notification.rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification.rules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1NotificationRulesRuleIdKey(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
) {
  return ['api', '/api/v1/notification/rules/{ruleId}', params] as const
}

export function useGetApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NotificationRulesRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.notification.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1NotificationRulesRuleIdKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}', 'PUT'] as const
}

export function usePutApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1NotificationRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .rules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1NotificationRulesRuleIdKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1NotificationRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1NotificationRulesRuleIdTestKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}/test', 'POST'] as const
}

export function usePostApiV1NotificationRulesRuleIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification.rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1NotificationRulesRuleIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[1]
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
              ReturnType<typeof client.api.v1.notification.rules>['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.rules>['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.notification
          .rules(params)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PlansKey(options?: Parameters<typeof client.api.v1.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans', keyArgs] as const
}

export function useGetApiV1Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PlansKey() {
  return ['api', '/api/v1/plans', 'POST'] as const
}

export function usePostApiV1Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.plans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.plans.post>[0]
      options?: Parameters<typeof client.api.v1.plans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.plans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.plans.post>[0]
        options?: Parameters<typeof client.api.v1.plans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.plans.post>[0]
            options?: Parameters<typeof client.api.v1.plans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PlansPlanIdOrKeyNextKey() {
  return ['api', '/api/v1/plans/{planIdOrKey}/next', 'POST'] as const
}

export function usePostApiV1PlansPlanIdOrKeyNext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PlansPlanIdOrKeyNextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plans(params).next.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PlansPlanIdKey(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans/{planId}', params, keyArgs] as const
}

export function useGetApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PlansPlanIdKey() {
  return ['api', '/api/v1/plans/{planId}', 'PUT'] as const
}

export function usePutApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PlansPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plans(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PlansPlanIdKey() {
  return ['api', '/api/v1/plans/{planId}', 'DELETE'] as const
}

export function useDeleteApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PlansPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PlansPlanIdAddonsKey(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans/{planId}/addons', params, keyArgs] as const
}

export function useGetApiV1PlansPlanIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdAddonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PlansPlanIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdAddonsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PlansPlanIdAddonsKey() {
  return ['api', '/api/v1/plans/{planId}/addons', 'POST'] as const
}

export function usePostApiV1PlansPlanIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PlansPlanIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.plans(params).addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PlansPlanIdAddonsPlanAddonIdKey(
  params: Parameters<typeof client.api.v1.plans>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0],
) {
  return ['api', '/api/v1/plans/{planId}/addons/{planAddonId}', params, params2] as const
}

export function useGetApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdAddonsPlanAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).addons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PlansPlanIdAddonsPlanAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.plans(params).addons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PlansPlanIdAddonsPlanAddonIdKey() {
  return ['api', '/api/v1/plans/{planId}/addons/{planAddonId}', 'PUT'] as const
}

export function usePutApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PlansPlanIdAddonsPlanAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .plans(params)
          .addons(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PlansPlanIdAddonsPlanAddonIdKey() {
  return ['api', '/api/v1/plans/{planId}/addons/{planAddonId}', 'DELETE'] as const
}

export function useDeleteApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PlansPlanIdAddonsPlanAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .plans(params)
          .addons(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PlansPlanIdArchiveKey() {
  return ['api', '/api/v1/plans/{planId}/archive', 'POST'] as const
}

export function usePostApiV1PlansPlanIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PlansPlanIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .plans(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PlansPlanIdPublishKey() {
  return ['api', '/api/v1/plans/{planId}/publish', 'POST'] as const
}

export function usePostApiV1PlansPlanIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PlansPlanIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .plans(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PortalMetersMeterSlugQueryKey(
  params: Parameters<typeof client.api.v1.portal.meters>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/portal/meters/{meterSlug}/query', params, keyArgs] as const
}

export function useGetApiV1PortalMetersMeterSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.portal.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PortalMetersMeterSlugQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.portal.meters(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PortalMetersMeterSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.portal.meters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PortalMetersMeterSlugQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.portal.meters(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PortalTokensKey(
  options?: Parameters<typeof client.api.v1.portal.tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/portal/tokens', keyArgs] as const
}

export function useGetApiV1PortalTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.portal.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PortalTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.portal.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PortalTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.portal.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PortalTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.portal.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PortalTokensKey() {
  return ['api', '/api/v1/portal/tokens', 'POST'] as const
}

export function usePostApiV1PortalTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.portal.tokens.post>[0]
      options?: Parameters<typeof client.api.v1.portal.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PortalTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.portal.tokens.post>[0]
        options?: Parameters<typeof client.api.v1.portal.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.portal.tokens.post>[0]
            options?: Parameters<typeof client.api.v1.portal.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.portal.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PortalTokensInvalidateKey() {
  return ['api', '/api/v1/portal/tokens/invalidate', 'POST'] as const
}

export function usePostApiV1PortalTokensInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[0]
      options?: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PortalTokensInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[0]
        options?: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[0]
            options?: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.portal.tokens.invalidate.post(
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

export function getPostApiV1StripeCheckoutSessionsKey() {
  return ['api', '/api/v1/stripe/checkout/sessions', 'POST'] as const
}

export function usePostApiV1StripeCheckoutSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[0]
      options?: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1StripeCheckoutSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[0]
        options?: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[0]
            options?: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.stripe.checkout.sessions.post(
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

export function getGetApiV1SubjectsKey() {
  return ['api', '/api/v1/subjects'] as const
}

export function useGetApiV1Subjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.subjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SubjectsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Subjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.subjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SubjectsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubjectsKey() {
  return ['api', '/api/v1/subjects', 'POST'] as const
}

export function usePostApiV1Subjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subjects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.subjects.post>[0]
      options?: Parameters<typeof client.api.v1.subjects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.subjects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.subjects.post>[0]
        options?: Parameters<typeof client.api.v1.subjects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.subjects.post>[0]
            options?: Parameters<typeof client.api.v1.subjects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
) {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}', params] as const
}

export function useGetApiV1SubjectsSubjectIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyKey() {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}', 'DELETE'] as const
}

export function useDeleteApiV1SubjectsSubjectIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SubjectsSubjectIdOrKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subjects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyEntitlementsKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subjects/{subjectIdOrKey}/entitlements', params, keyArgs] as const
}

export function useGetApiV1SubjectsSubjectIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subjects(params).entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsKey() {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}/entitlements', 'POST'] as const
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubjectsSubjectIdOrKeyEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subjects>['entitlements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    'POST',
  ] as const
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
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
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['grants']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['grants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .grants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    'PUT',
  ] as const
}

export function usePutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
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
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['override']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['override']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .override.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
) {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    params,
    params2,
  ] as const
}

export function useGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    'DELETE',
  ] as const
}

export function useDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryKey(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryKey(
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
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/reset',
    'POST',
  ] as const
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subjects>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subjects(params)
          .entitlements(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsKey() {
  return ['api', '/api/v1/subscriptions', 'POST'] as const
}

export function usePostApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.subscriptions.post>[0]
        options?: Parameters<typeof client.api.v1.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.subscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsSubscriptionIdKey(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{subscriptionId}', params, keyArgs] as const
}

export function useGetApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1SubscriptionsSubscriptionIdKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function useDeleteApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1SubscriptionsSubscriptionIdKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function usePatchApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1SubscriptionsSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsSubscriptionIdAddonsKey(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
) {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/addons', params] as const
}

export function useGetApiV1SubscriptionsSubscriptionIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsSubscriptionIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdAddonsKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/addons', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['addons']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdKey(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0],
) {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    params,
    params2,
  ] as const
}

export function useGetApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .addons(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .addons(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    'PATCH',
  ] as const
}

export function usePatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .addons(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdCancelKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/cancel', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdChangeKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/change', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdChange<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['change']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .change.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdMigrateKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/migrate', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdMigrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .migrate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdRestoreKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/restore', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/unschedule-cancelation', 'POST'] as const
}

export function usePostApiV1SubscriptionsSubscriptionIdUnscheduleCancelation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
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
              ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          ['unschedule-cancelation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2CustomersCustomerIdOrKeyEntitlementsKey(
  params: Parameters<typeof client.api.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/customers/{customerIdOrKey}/entitlements', params, keyArgs] as const
}

export function useGetApiV2CustomersCustomerIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2CustomersCustomerIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsKey() {
  return ['api', '/api/v2/customers/{customerIdOrKey}/entitlements', 'POST'] as const
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV2CustomersCustomerIdOrKeyEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.customers>['entitlements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyKey(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
) {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    params,
    params2,
  ] as const
}

export function useGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    'DELETE',
  ] as const
}

export function useDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    'POST',
  ] as const
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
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
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['grants']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['grants']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .grants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryKey(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    'PUT',
  ] as const
}

export function usePutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.customers>['entitlements']
            >['override']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.customers>['entitlements']
            >['override']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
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
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['override']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['override']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .override.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset',
    'POST',
  ] as const
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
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
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueKey(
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
            ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2
          .customers(params)
          .entitlements(params2)
          .value.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2EntitlementsKey(
  options?: Parameters<typeof client.api.v2.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/entitlements', keyArgs] as const
}

export function useGetApiV2Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.entitlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EntitlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2EntitlementsEntitlementIdKey(
  params: Parameters<typeof client.api.v2.entitlements>[0],
) {
  return ['api', '/api/v2/entitlements/{entitlementId}', params] as const
}

export function useGetApiV2EntitlementsEntitlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.entitlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.entitlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EntitlementsEntitlementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.entitlements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2EntitlementsEntitlementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.entitlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v2.entitlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EntitlementsEntitlementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.entitlements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2EventsKey(options?: Parameters<typeof client.api.v2.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/events', keyArgs] as const
}

export function useGetApiV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV2GrantsKey(options?: Parameters<typeof client.api.v2.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/grants', keyArgs] as const
}

export function useGetApiV2Grants<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.grants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.grants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV2Grants<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.grants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v2.grants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV2GrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v2.grants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
