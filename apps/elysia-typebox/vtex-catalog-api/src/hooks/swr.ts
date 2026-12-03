import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAddonPvtGiftlistGetListIdKey(
  params: Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
) {
  return ['api', '/api/addon/pvt/giftlist/get/{listId}', params] as const
}

export function useGetApiAddonPvtGiftlistGetListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAddonPvtGiftlistGetListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.addon.pvt.giftlist.get(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAddonPvtGiftlistGetListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAddonPvtGiftlistGetListIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.addon.pvt.giftlist.get(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAddonPvtReviewGetProductRateProductIdKey(
  params: Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
) {
  return ['api', '/api/addon/pvt/review/GetProductRate/{productId}', params] as const
}

export function useGetApiAddonPvtReviewGetProductRateProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAddonPvtReviewGetProductRateProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.addon.pvt.review
          .GetProductRate(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAddonPvtReviewGetProductRateProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAddonPvtReviewGetProductRateProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.addon.pvt.review
          .GetProductRate(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtAttachmentKey() {
  return ['api', '/api/catalog/pvt/attachment', 'POST'] as const
}

export function usePostApiCatalogPvtAttachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.attachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.attachment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.attachment.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.attachment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.attachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.attachment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.attachment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtAttachmentAttachmentidKey(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
) {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', params] as const
}

export function useGetApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtAttachmentAttachmentidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.attachment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtAttachmentAttachmentidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.attachment(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtAttachmentAttachmentidKey() {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', 'PUT'] as const
}

export function usePutApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtAttachmentAttachmentidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .attachment(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtAttachmentAttachmentidKey() {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtAttachmentAttachmentidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .attachment(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtAttachmentsKey() {
  return ['api', '/api/catalog/pvt/attachments'] as const
}

export function useGetApiCatalogPvtAttachments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtAttachmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtAttachments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtAttachmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtBrandKey() {
  return ['api', '/api/catalog/pvt/brand', 'POST'] as const
}

export function usePostApiCatalogPvtBrand<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.brand.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.brand.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtBrandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.brand.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.brand.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.brand.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.brand.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.brand.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtBrandBrandIdKey(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
) {
  return ['api', '/api/catalog/pvt/brand/{brandId}', params] as const
}

export function useGetApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtBrandBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.brand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtBrandBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.brand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtBrandBrandIdKey() {
  return ['api', '/api/catalog/pvt/brand/{brandId}', 'PUT'] as const
}

export function usePutApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtBrandBrandIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .brand(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtBrandBrandIdKey() {
  return ['api', '/api/catalog/pvt/brand/{brandId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtBrandBrandIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .brand(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtCategoryKey() {
  return ['api', '/api/catalog/pvt/category', 'POST'] as const
}

export function usePostApiCatalogPvtCategory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.category.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.category.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.category.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.category.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.category.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.category.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.category.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtCategoryCategoryIdKey(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
) {
  return ['api', '/api/catalog/pvt/category/{categoryId}', params] as const
}

export function useGetApiCatalogPvtCategoryCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCategoryCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.category(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCategoryCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCategoryCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.category(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtCategoryCategoryIdKey() {
  return ['api', '/api/catalog/pvt/category/{categoryId}', 'PUT'] as const
}

export function usePutApiCatalogPvtCategoryCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtCategoryCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .category(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtCollectionKey() {
  return ['api', '/api/catalog/pvt/collection', 'POST'] as const
}

export function usePostApiCatalogPvtCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.collection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtCollectionIndexKey() {
  return ['api', '/api/catalog/pvt/collection/', 'POST'] as const
}

export function usePostApiCatalogPvtCollectionIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtCollectionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.collection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtCollectionInactiveKey() {
  return ['api', '/api/catalog/pvt/collection/inactive'] as const
}

export function useGetApiCatalogPvtCollectionInactive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionInactiveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.collection.inactive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCollectionInactive<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionInactiveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.collection.inactive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogPvtCollectionStockkeepingunitImportfileexampleKey() {
  return ['api', '/api/catalog/pvt/collection/stockkeepingunit/importfileexample'] as const
}

export function useGetApiCatalogPvtCollectionStockkeepingunitImportfileexample<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionStockkeepingunitImportfileexampleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCollectionStockkeepingunitImportfileexample<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionStockkeepingunitImportfileexampleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogPvtCollectionCollectionIdKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
) {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', params] as const
}

export function useGetApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtCollectionCollectionIdKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', 'PUT'] as const
}

export function usePutApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtCollectionCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtCollectionCollectionIdKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtCollectionCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtCollectionCollectionIdPositionKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}/position', 'POST'] as const
}

export function usePostApiCatalogPvtCollectionCollectionIdPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtCollectionCollectionIdPositionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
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
              ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .position.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtCollectionCollectionIdProductsKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/collection/{collectionId}/products', params, keyArgs] as const
}

export function useGetApiCatalogPvtCollectionCollectionIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCollectionCollectionIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeKey() {
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importexclude',
    'POST',
  ] as const
}

export function usePostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importexclude']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog.pvt.collection
            >['stockkeepingunit']['importexclude']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importexclude']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importexclude']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog.pvt.collection
            >['stockkeepingunit']['importexclude']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importexclude']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importexclude']['post']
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
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importexclude']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importexclude']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .stockkeepingunit.importexclude.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertKey() {
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importinsert',
    'POST',
  ] as const
}

export function usePostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importinsert']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog.pvt.collection
            >['stockkeepingunit']['importinsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importinsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importinsert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog.pvt.collection
            >['stockkeepingunit']['importinsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importinsert']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importinsert']['post']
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
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importinsert']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importinsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .stockkeepingunit.importinsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtCollectionCollectionIdSubcollectionKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
) {
  return ['api', '/api/catalog/pvt/collection/{collectionId}/subcollection', params] as const
}

export function useGetApiCatalogPvtCollectionCollectionIdSubcollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdSubcollectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .subcollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtCollectionCollectionIdSubcollection<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtCollectionCollectionIdSubcollectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .collection(params)
          .subcollection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtProductKey() {
  return ['api', '/api/catalog/pvt/product', 'POST'] as const
}

export function usePostApiCatalogPvtProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.product.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.product.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtProductKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.product.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.product.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.product.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.product.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.product.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtProductProductIdKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}', params] as const
}

export function useGetApiCatalogPvtProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.product(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtProductProductIdKey() {
  return ['api', '/api/catalog/pvt/product/{productId}', 'PUT'] as const
}

export function usePutApiCatalogPvtProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtProductProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtProductProductIdSalespolicyKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/salespolicy', params] as const
}

export function useGetApiCatalogPvtProductProductIdSalespolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSalespolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .salespolicy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtProductProductIdSalespolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSalespolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .salespolicy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
    'POST',
  ] as const
}

export function usePostApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .salespolicy(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .salespolicy(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtProductProductIdSimilarcategoryIndexKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/similarcategory/', params] as const
}

export function useGetApiCatalogPvtProductProductIdSimilarcategoryIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSimilarcategoryIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .similarcategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtProductProductIdSimilarcategoryIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSimilarcategoryIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .similarcategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
    'POST',
  ] as const
}

export function usePostApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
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
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .similarcategory(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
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
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .similarcategory(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtProductProductIdSpecificationKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', params] as const
}

export function useGetApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtProductProductIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtProductProductIdSpecificationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', 'POST'] as const
}

export function usePostApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtProductProductIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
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
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtProductProductIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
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
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specification.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/specification/{specificationId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtProductProductIdSpecificationSpecificationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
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
                ReturnType<typeof client.api.catalog.pvt.product>['specification']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['specification']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specification(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCatalogPvtProductProductIdSpecificationvalueKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specificationvalue', 'PUT'] as const
}

export function usePutApiCatalogPvtProductProductIdSpecificationvalue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtProductProductIdSpecificationvalueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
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
              ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .product(params)
          .specificationvalue.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkuattachmentKey() {
  return ['api', '/api/catalog/pvt/skuattachment', 'POST'] as const
}

export function usePostApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkuattachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuattachment.post(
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

export function getDeleteApiCatalogPvtSkuattachmentKey() {
  return ['api', '/api/catalog/pvt/skuattachment', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuattachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuattachment.delete(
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

export function getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdKey() {
  return ['api', '/api/catalog/pvt/skuattachment/{skuAttachmentAssociationId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuattachment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuattachment(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkucomplementKey() {
  return ['api', '/api/catalog/pvt/skucomplement', 'POST'] as const
}

export function usePostApiCatalogPvtSkucomplement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkucomplementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skucomplement.post(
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

export function getGetApiCatalogPvtSkucomplementSkuComplementIdKey(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
) {
  return ['api', '/api/catalog/pvt/skucomplement/{skuComplementId}', params] as const
}

export function useGetApiCatalogPvtSkucomplementSkuComplementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkucomplementSkuComplementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skucomplement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSkucomplementSkuComplementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkucomplementSkuComplementIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skucomplement(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSkucomplementSkuComplementIdKey() {
  return ['api', '/api/catalog/pvt/skucomplement/{skuComplementId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkucomplementSkuComplementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkucomplementSkuComplementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skucomplement(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkuserviceKey() {
  return ['api', '/api/catalog/pvt/skuservice', 'POST'] as const
}

export function usePostApiCatalogPvtSkuservice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservice.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkuserviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skuservice.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuservice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skuservice.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuservice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtSkuserviceSkuServiceIdKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
) {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', params] as const
}

export function useGetApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuserviceSkuServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.skuservice(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuserviceSkuServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.skuservice(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSkuserviceSkuServiceIdKey() {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSkuserviceSkuServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservice(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSkuserviceSkuServiceIdKey() {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuserviceSkuServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservice(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkuservicetypeKey() {
  return ['api', '/api/catalog/pvt/skuservicetype', 'POST'] as const
}

export function usePostApiCatalogPvtSkuservicetype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkuservicetypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuservicetype.post(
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

export function getGetApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
) {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', params] as const
}

export function useGetApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetype(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetype(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey() {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetype(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey() {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetype(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkuservicetypeattachmentKey() {
  return ['api', '/api/catalog/pvt/skuservicetypeattachment', 'POST'] as const
}

export function usePostApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkuservicetypeattachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuservicetypeattachment.post(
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

export function getDeleteApiCatalogPvtSkuservicetypeattachmentKey() {
  return ['api', '/api/catalog/pvt/skuservicetypeattachment', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuservicetypeattachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuservicetypeattachment.delete(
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

export function getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdKey() {
  return [
    'api',
    '/api/catalog/pvt/skuservicetypeattachment/{skuServiceTypeAttachmentId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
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
              ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetypeattachment(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSkuservicevalueKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue', 'POST'] as const
}

export function usePostApiCatalogPvtSkuservicevalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSkuservicevalueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.skuservicevalue.post(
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

export function getGetApiCatalogPvtSkuservicevalueSkuServiceValueIdKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
) {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', params] as const
}

export function useGetApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuservicevalueSkuServiceValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicevalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSkuservicevalueSkuServiceValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicevalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicevalue(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[1]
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
              ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicevalue(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSpecificationKey() {
  return ['api', '/api/catalog/pvt/specification', 'POST'] as const
}

export function usePostApiCatalogPvtSpecification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.specification.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.specification.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.specification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.specification.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.specification.post(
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

export function getGetApiCatalogPvtSpecificationNonstructuredKey(
  options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/specification/nonstructured', keyArgs] as const
}

export function useGetApiCatalogPvtSpecificationNonstructured<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationNonstructuredKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog.pvt.specification.nonstructured.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSpecificationNonstructured<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationNonstructuredKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog.pvt.specification.nonstructured.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredKey() {
  return ['api', '/api/catalog/pvt/specification/nonstructured', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSpecificationNonstructured<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSpecificationNonstructuredKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[0]
        options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.specification.nonstructured.delete(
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

export function getGetApiCatalogPvtSpecificationNonstructuredIdKey(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
) {
  return ['api', '/api/catalog/pvt/specification/nonstructured/{Id}', params] as const
}

export function useGetApiCatalogPvtSpecificationNonstructuredId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationNonstructuredIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.specification
          .nonstructured(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSpecificationNonstructuredId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationNonstructuredIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.specification
          .nonstructured(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredIdKey() {
  return ['api', '/api/catalog/pvt/specification/nonstructured/{Id}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSpecificationNonstructuredId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSpecificationNonstructuredIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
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
              ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.specification
          .nonstructured(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtSpecificationSpecificationIdKey(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
) {
  return ['api', '/api/catalog/pvt/specification/{specificationId}', params] as const
}

export function useGetApiCatalogPvtSpecificationSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationSpecificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .specification(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSpecificationSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationSpecificationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .specification(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSpecificationSpecificationIdKey() {
  return ['api', '/api/catalog/pvt/specification/{specificationId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSpecificationSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSpecificationSpecificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .specification(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSpecificationgroupKey() {
  return ['api', '/api/catalog/pvt/specificationgroup', 'POST'] as const
}

export function usePostApiCatalogPvtSpecificationgroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSpecificationgroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.specificationgroup.post(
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

export function getPutApiCatalogPvtSpecificationgroupGroupIdKey() {
  return ['api', '/api/catalog/pvt/specificationgroup/{groupId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSpecificationgroupGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationgroup>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSpecificationgroupGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .specificationgroup(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSpecificationvalueKey() {
  return ['api', '/api/catalog/pvt/specificationvalue', 'POST'] as const
}

export function usePostApiCatalogPvtSpecificationvalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSpecificationvalueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.specificationvalue.post(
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

export function getGetApiCatalogPvtSpecificationvalueSpecificationValueIdKey(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
) {
  return ['api', '/api/catalog/pvt/specificationvalue/{specificationValueId}', params] as const
}

export function useGetApiCatalogPvtSpecificationvalueSpecificationValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationvalueSpecificationValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .specificationvalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSpecificationvalueSpecificationValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSpecificationvalueSpecificationValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .specificationvalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSpecificationvalueSpecificationValueIdKey() {
  return ['api', '/api/catalog/pvt/specificationvalue/{specificationValueId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSpecificationvalueSpecificationValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSpecificationvalueSpecificationValueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .specificationvalue(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitKey(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/stockkeepingunit', keyArgs] as const
}

export function useGetApiCatalogPvtStockkeepingunit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtStockkeepingunitKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit', 'POST'] as const
}

export function usePostApiCatalogPvtStockkeepingunit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtStockkeepingunitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit.post(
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

export function getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/copy/{skuIdfrom}/{skuIdto}/file/',
    'PUT',
  ] as const
}

export function usePutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.copy>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
            >['file']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
            >['file']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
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
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
              >['file']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
              >['file']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit
          .copy(params)(params2)
          .file.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/disassociate/{skuId}/file/{skuFileId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
          >['delete']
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
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit
          .disassociate(params)
          .file(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}', 'PUT'] as const
}

export function usePutApiCatalogPvtStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtStockkeepingunitSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdAttachmentKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/attachment', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdAttachmentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdAttachmentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .attachment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdComplementKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/complement', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdComplement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdComplementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .complement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdComplement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdComplementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .complement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0],
) {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/complement/{complementTypeId}',
    params,
    params2,
  ] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .complement(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .complement(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdEanKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdEanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .ean.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdEanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .ean.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdEanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .ean.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdEanEanKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}', 'POST'] as const
}

export function usePostApiCatalogPvtStockkeepingunitSkuIdEanEan<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtStockkeepingunitSkuIdEanEanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .ean(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdEanEan<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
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
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .ean(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdFileKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdFileKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', 'POST'] as const
}

export function usePostApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtStockkeepingunitSkuIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}', 'PUT'] as const
}

export function usePutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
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
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .file(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitSkuIdSpecificationKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitSkuIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'PUT'] as const
}

export function usePutApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'POST'] as const
}

export function usePostApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/specification/{specificationId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
          >['delete']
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
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specification(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specificationvalue', 'PUT'] as const
}

export function usePutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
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
                typeof client.api.catalog.pvt.stockkeepingunit
              >['specificationvalue']['put']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.stockkeepingunit
              >['specificationvalue']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(params)
          .specificationvalue.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogPvtStockkeepingunitkitKey(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', keyArgs] as const
}

export function useGetApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitkitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitkitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogPvtStockkeepingunitkitKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', 'POST'] as const
}

export function usePostApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtStockkeepingunitkitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.post(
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

export function getDeleteApiCatalogPvtStockkeepingunitkitKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitkitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[0]
        options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.delete(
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

export function getGetApiCatalogPvtStockkeepingunitkitKitIdKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit/{kitId}', params] as const
}

export function useGetApiCatalogPvtStockkeepingunitkitKitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitkitKitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunitkit(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtStockkeepingunitkitKitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtStockkeepingunitkitKitIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunitkit(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtStockkeepingunitkitKitIdKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit/{kitId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtStockkeepingunitkitKitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtStockkeepingunitkitKitIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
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
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunitkit(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSubcollectionKey() {
  return ['api', '/api/catalog/pvt/subcollection', 'POST'] as const
}

export function usePostApiCatalogPvtSubcollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.subcollection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.subcollection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSubcollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.subcollection.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.subcollection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.subcollection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.subcollection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.subcollection.post(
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

export function getGetApiCatalogPvtSubcollectionSubCollectionIdKey(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
) {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', params] as const
}

export function useGetApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSubcollectionSubCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogPvtSubcollectionSubCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogPvtSubcollectionSubCollectionIdKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSubcollectionSubCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSubcollectionSubCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdBrandKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}/brand', 'POST'] as const
}

export function usePostApiCatalogPvtSubcollectionSubCollectionIdBrand<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSubcollectionSubCollectionIdBrandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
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
              ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .brand.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{brandId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .brand(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{categoryId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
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
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .brand(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}/category', 'POST'] as const
}

export function usePostApiCatalogPvtSubcollectionSubCollectionIdCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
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
              ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .category.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit',
    'POST',
  ] as const
}

export function usePostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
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
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .stockkeepingunit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit/{skuId}',
    'DELETE',
  ] as const
}

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
          >['delete']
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
                ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(params)
          .stockkeepingunit(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogPvtSupplierKey() {
  return ['api', '/api/catalog/pvt/supplier', 'POST'] as const
}

export function usePostApiCatalogPvtSupplier<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog.pvt.supplier.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.supplier.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogPvtSupplierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog.pvt.supplier.post>[0]
        options: Parameters<typeof client.api.catalog.pvt.supplier.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog.pvt.supplier.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.supplier.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt.supplier.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCatalogPvtSupplierSupplierIdKey() {
  return ['api', '/api/catalog/pvt/supplier/{supplierId}', 'PUT'] as const
}

export function usePutApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogPvtSupplierSupplierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .supplier(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCatalogPvtSupplierSupplierIdKey() {
  return ['api', '/api/catalog/pvt/supplier/{supplierId}', 'DELETE'] as const
}

export function useDeleteApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCatalogPvtSupplierSupplierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog.pvt
          .supplier(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubCategoryTreeCategoryLevelsKey(
  params: Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
) {
  return ['api', '/api/catalog_system/pub/category/tree/{categoryLevels}', params] as const
}

export function useGetApiCatalogSystemPubCategoryTreeCategoryLevels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubCategoryTreeCategoryLevelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.category
          .tree(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubCategoryTreeCategoryLevels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubCategoryTreeCategoryLevelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.category
          .tree(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsVariationsProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
) {
  return ['api', '/api/catalog_system/pub/products/variations/{productId}', params] as const
}

export function useGetApiCatalogSystemPubProductsVariationsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsVariationsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .variations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsVariationsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsVariationsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .variations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubSaleschannelSalesChannelIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
) {
  return ['api', '/api/catalog_system/pub/saleschannel/{salesChannelId}', params] as const
}

export function useGetApiCatalogSystemPubSaleschannelSalesChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSaleschannelSalesChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub
          .saleschannel(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSaleschannelSalesChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSaleschannelSalesChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub
          .saleschannel(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsKey() {
  return ['api', '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids', 'POST'] as const
}

export function usePostApiCatalogSystemPubSkuStockkeepingunitidsbyrefids<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>[0]
      options: Parameters<
        typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
        >[0]
        options: Parameters<
          typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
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
              typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
            >[0]
            options: Parameters<
              typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post(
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

export function getGetApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listByCategoryId/{categoryId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listByCategoryId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listByCategoryId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/{categoryId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listTreeByCategoryId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listTreeByCategoryId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubSpecificationFieldGetFieldIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/fieldGet/{fieldId}', params] as const
}

export function useGetApiCatalogSystemPubSpecificationFieldGetFieldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldGetFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldGet(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSpecificationFieldGetFieldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldGetFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldGet(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubSpecificationFieldvalueFieldIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/fieldvalue/{fieldId}', params] as const
}

export function useGetApiCatalogSystemPubSpecificationFieldvalueFieldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldvalueFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldvalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSpecificationFieldvalueFieldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationFieldvalueFieldIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldvalue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubSpecificationGroupGetGroupIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/groupGet/{groupId}', params] as const
}

export function useGetApiCatalogSystemPubSpecificationGroupGetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationGroupGetGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .groupGet(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubSpecificationGroupGetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubSpecificationGroupGetGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .groupGet(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtBrandListKey() {
  return ['api', '/api/catalog_system/pvt/brand/list'] as const
}

export function useGetApiCatalogSystemPvtBrandList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.brand.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtBrandList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.brand.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtBrandPagedlistKey(
  options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/brand/pagedlist', keyArgs] as const
}

export function useGetApiCatalogSystemPvtBrandPagedlist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandPagedlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.brand.pagedlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtBrandPagedlist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandPagedlistKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.brand.pagedlist.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtBrandBrandIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.brand>[0],
) {
  return ['api', '/api/catalog_system/pvt/brand/{brandId}', params] as const
}

export function useGetApiCatalogSystemPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.brand>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.brand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.brand>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtBrandBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.brand(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtCollectionSearchKey(
  options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/collection/search', keyArgs] as const
}

export function useGetApiCatalogSystemPvtCollectionSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCollectionSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.collection.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtCollectionSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCollectionSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.collection.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtCollectionSearchSearchTermsKey(
  params: Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/collection/search/{searchTerms}',
    params,
    keyArgs,
  ] as const
}

export function useGetApiCatalogSystemPvtCollectionSearchSearchTerms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCollectionSearchSearchTermsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.collection
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtCollectionSearchSearchTerms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCollectionSearchSearchTermsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.collection
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtCommercialconditionListKey() {
  return ['api', '/api/catalog_system/pvt/commercialcondition/list'] as const
}

export function useGetApiCatalogSystemPvtCommercialconditionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCommercialconditionListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.commercialcondition.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtCommercialconditionList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCommercialconditionListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.commercialcondition.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtCommercialconditionCommercialConditionIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/commercialcondition/{commercialConditionId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPvtCommercialconditionCommercialConditionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCommercialconditionCommercialConditionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .commercialcondition(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtCommercialconditionCommercialConditionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtCommercialconditionCommercialConditionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .commercialcondition(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtProductsGetIndexedInfoProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/GetIndexedInfo/{productId}', params] as const
}

export function useGetApiCatalogSystemPvtProductsGetIndexedInfoProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsGetIndexedInfoProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .GetIndexedInfo(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtProductsGetIndexedInfoProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsGetIndexedInfoProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .GetIndexedInfo(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtProductsGetProductAndSkuIdsKey(
  options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/products/GetProductAndSkuIds', keyArgs] as const
}

export function useGetApiCatalogSystemPvtProductsGetProductAndSkuIds<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsGetProductAndSkuIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.products.GetProductAndSkuIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtProductsGetProductAndSkuIds<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsGetProductAndSkuIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.products.GetProductAndSkuIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtProductsProductgetProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/productget/{productId}', params] as const
}

export function useGetApiCatalogSystemPvtProductsProductgetProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductgetProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productget(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtProductsProductgetProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductgetProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productget(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtProductsProductgetbyrefidRefIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/productgetbyrefid/{refId}', params] as const
}

export function useGetApiCatalogSystemPvtProductsProductgetbyrefidRefId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductgetbyrefidRefIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productgetbyrefid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtProductsProductgetbyrefidRefId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductgetbyrefidRefIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productgetbyrefid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtProductsProductIdSpecificationKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/{productId}/specification', params] as const
}

export function useGetApiCatalogSystemPvtProductsProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .products(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtProductsProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtProductsProductIdSpecificationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .products(params)
          .specification.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSystemPvtProductsProductIdSpecificationKey() {
  return ['api', '/api/catalog_system/pvt/products/{productId}/specification', 'POST'] as const
}

export function usePostApiCatalogSystemPvtProductsProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtProductsProductIdSpecificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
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
              ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt
          .products(params)
          .specification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSaleschannelListKey() {
  return ['api', '/api/catalog_system/pvt/saleschannel/list'] as const
}

export function useGetApiCatalogSystemPvtSaleschannelList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSaleschannelListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.saleschannel.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSaleschannelList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSaleschannelListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.saleschannel.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSystemPvtSellerKey() {
  return ['api', '/api/catalog_system/pvt/seller', 'PUT'] as const
}

export function usePutApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.seller.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.seller.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSystemPvtSellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.seller.put>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.seller.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.seller.put>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.seller.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.seller.put(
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

export function getPostApiCatalogSystemPvtSellerKey() {
  return ['api', '/api/catalog_system/pvt/seller', 'POST'] as const
}

export function usePostApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.seller.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.seller.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.seller.post>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.seller.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.seller.post>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.seller.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.seller.post(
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

export function getGetApiCatalogSystemPvtSellerListKey(
  options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/seller/list', keyArgs] as const
}

export function useGetApiCatalogSystemPvtSellerList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellerListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.seller.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSellerList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellerListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.seller.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSellerSellerIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.seller>[0],
) {
  return ['api', '/api/catalog_system/pvt/seller/{sellerId}', params] as const
}

export function useGetApiCatalogSystemPvtSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.seller>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellerSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .seller(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSellerSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.seller>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellerSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .seller(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSellersSellerIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
) {
  return ['api', '/api/catalog_system/pvt/sellers/{sellerId}', params] as const
}

export function useGetApiCatalogSystemPvtSellersSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellersSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .sellers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSellersSellerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSellersSellerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .sellers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSystemPvtSkuAssociateattachmentsKey() {
  return ['api', '/api/catalog_system/pvt/sku/associateattachments', 'POST'] as const
}

export function usePostApiCatalogSystemPvtSkuAssociateattachments<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSkuAssociateattachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.sku.associateattachments.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.sku.associateattachments.post(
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

export function getGetApiCatalogSystemPvtSkuComplementsParentSkuIdTypeKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/complements/{parentSkuId}/{type}',
    params,
    params2,
  ] as const
}

export function useGetApiCatalogSystemPvtSkuComplementsParentSkuIdType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuComplementsParentSkuIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .complements(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuComplementsParentSkuIdType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuComplementsParentSkuIdTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .complements(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitByProductId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitByProductId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/{alternateId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyalternateId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyalternateId(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitbyeanEanKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
) {
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitbyean/{ean}', params] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitbyeanEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyeanEanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyean(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitbyeanEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyeanEanKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyean(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/{skuId}',
    params,
    keyArgs,
  ] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
) {
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/{refId}', params] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitidbyrefid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitidbyrefid(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitidsKey(
  options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitids', keyArgs] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitids<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.sku.stockkeepingunitids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitids<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.sku.stockkeepingunitids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelKey(
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel', keyArgs] as const
}

export function useGetApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdKey() {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function usePostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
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
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.skuseller
          .changenotification(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdKey() {
  return ['api', '/api/catalog_system/pvt/skuseller/changenotification/{skuId}', 'POST'] as const
}

export function usePostApiCatalogSystemPvtSkusellerChangenotificationSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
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
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.skuseller
          .changenotification(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdKey() {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function usePostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.remove>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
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
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.skuseller
          .remove(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}',
    params,
    params2,
  ] as const
}

export function useGetApiCatalogSystemPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .skuseller(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSkusellerSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt
          .skuseller(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSystemPvtSpecificationFieldKey() {
  return ['api', '/api/catalog_system/pvt/specification/field', 'PUT'] as const
}

export function usePutApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSystemPvtSpecificationFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.specification.field.put(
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

export function getPostApiCatalogSystemPvtSpecificationFieldKey() {
  return ['api', '/api/catalog_system/pvt/specification/field', 'POST'] as const
}

export function usePostApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSpecificationFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.specification.field.post(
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

export function getPutApiCatalogSystemPvtSpecificationFieldValueKey() {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue', 'PUT'] as const
}

export function usePutApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSystemPvtSpecificationFieldValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.specification.fieldValue.put
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.specification.fieldValue.put(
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

export function getPostApiCatalogSystemPvtSpecificationFieldValueKey() {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue', 'POST'] as const
}

export function usePostApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSystemPvtSpecificationFieldValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[0]
        options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.specification.fieldValue.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.catalog_system.pvt.specification.fieldValue.post(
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

export function getGetApiCatalogSystemPvtSpecificationFieldValueFieldValueIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
) {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue/{fieldValueId}', params] as const
}

export function useGetApiCatalogSystemPvtSpecificationFieldValueFieldValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSpecificationFieldValueFieldValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .fieldValue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSpecificationFieldValueFieldValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSpecificationFieldValueFieldValueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .fieldValue(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdKey(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/specification/groupbycategory/{categoryId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .groupbycategory(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .groupbycategory(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
