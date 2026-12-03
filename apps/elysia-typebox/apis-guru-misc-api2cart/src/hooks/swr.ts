import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountCartAddJsonKey() {
  return ['account.cart.add.json'] as const
}

export function getAccountCartListJsonKey() {
  return ['account.cart.list.json'] as const
}

export function getAccountConfigUpdateJsonKey() {
  return ['account.config.update.json'] as const
}

export function getAccountFailedWebhooksJsonKey() {
  return ['account.failed_webhooks.json'] as const
}

export function getAccountSupportedPlatformsJsonKey() {
  return ['account.supported_platforms.json'] as const
}

export function getAttributeAddJsonKey() {
  return ['attribute.add.json'] as const
}

export function getAttributeAssignGroupJsonKey() {
  return ['attribute.assign.group.json'] as const
}

export function getAttributeAssignSetJsonKey() {
  return ['attribute.assign.set.json'] as const
}

export function getAttributeAttributesetListJsonKey() {
  return ['attribute.attributeset.list.json'] as const
}

export function getAttributeCountJsonKey() {
  return ['attribute.count.json'] as const
}

export function getAttributeDeleteJsonKey() {
  return ['attribute.delete.json'] as const
}

export function getAttributeGroupListJsonKey() {
  return ['attribute.group.list.json'] as const
}

export function getAttributeInfoJsonKey() {
  return ['attribute.info.json'] as const
}

export function getAttributeListJsonKey() {
  return ['attribute.list.json'] as const
}

export function getAttributeTypeListJsonKey() {
  return ['attribute.type.list.json'] as const
}

export function getAttributeUnassignGroupJsonKey() {
  return ['attribute.unassign.group.json'] as const
}

export function getAttributeUnassignSetJsonKey() {
  return ['attribute.unassign.set.json'] as const
}

export function getAttributeUpdateJsonKey() {
  return ['attribute.update.json'] as const
}

export function getBasketInfoJsonKey() {
  return ['basket.info.json'] as const
}

export function getBasketItemAddJsonKey() {
  return ['basket.item.add.json'] as const
}

export function getBasketLiveShippingServiceCreateJsonKey() {
  return ['basket.live_shipping_service.create.json'] as const
}

export function getBasketLiveShippingServiceDeleteJsonKey() {
  return ['basket.live_shipping_service.delete.json'] as const
}

export function getBasketLiveShippingServiceListJsonKey() {
  return ['basket.live_shipping_service.list.json'] as const
}

export function getBridgeDeleteJsonKey() {
  return ['bridge.delete.json'] as const
}

export function getBridgeDownloadFileKey() {
  return ['bridge.download.file'] as const
}

export function getBridgeUpdateJsonKey() {
  return ['bridge.update.json'] as const
}

export function getCartBridgeJsonKey() {
  return ['cart.bridge.json'] as const
}

export function getCartCatalogPriceRulesCountJsonKey() {
  return ['cart.catalog_price_rules.count.json'] as const
}

export function getCartCatalogPriceRulesListJsonKey() {
  return ['cart.catalog_price_rules.list.json'] as const
}

export function getCartClearCacheJsonKey() {
  return ['cart.clear_cache.json'] as const
}

export function getCartConfigJsonKey() {
  return ['cart.config.json'] as const
}

export function getCartConfigUpdateJsonKey() {
  return ['cart.config.update.json'] as const
}

export function getCartCouponAddJsonKey() {
  return ['cart.coupon.add.json'] as const
}

export function getCartCouponConditionAddJsonKey() {
  return ['cart.coupon.condition.add.json'] as const
}

export function getCartCouponCountJsonKey() {
  return ['cart.coupon.count.json'] as const
}

export function getCartCouponDeleteJsonKey() {
  return ['cart.coupon.delete.json'] as const
}

export function getCartCouponListJsonKey() {
  return ['cart.coupon.list.json'] as const
}

export function getCartCreateJsonKey() {
  return ['cart.create.json'] as const
}

export function getCartDeleteJsonKey() {
  return ['cart.delete.json'] as const
}

export function getCartDisconnectJsonKey() {
  return ['cart.disconnect.json'] as const
}

export function getCartGiftcardAddJsonKey() {
  return ['cart.giftcard.add.json'] as const
}

export function getCartGiftcardCountJsonKey() {
  return ['cart.giftcard.count.json'] as const
}

export function getCartGiftcardListJsonKey() {
  return ['cart.giftcard.list.json'] as const
}

export function getCartInfoJsonKey() {
  return ['cart.info.json'] as const
}

export function getCartListJsonKey() {
  return ['cart.list.json'] as const
}

export function getCartMetaDataListJsonKey() {
  return ['cart.meta_data.list.json'] as const
}

export function getCartMetaDataSetJsonKey() {
  return ['cart.meta_data.set.json'] as const
}

export function getCartMetaDataUnsetJsonKey() {
  return ['cart.meta_data.unset.json'] as const
}

export function getCartMethodsJsonKey() {
  return ['cart.methods.json'] as const
}

export function getCartPluginListJsonKey() {
  return ['cart.plugin.list.json'] as const
}

export function getCartScriptAddJsonKey() {
  return ['cart.script.add.json'] as const
}

export function getCartScriptDeleteJsonKey() {
  return ['cart.script.delete.json'] as const
}

export function getCartScriptListJsonKey() {
  return ['cart.script.list.json'] as const
}

export function getCartShippingZonesListJsonKey() {
  return ['cart.shipping_zones.list.json'] as const
}

export function getCartValidateJsonKey() {
  return ['cart.validate.json'] as const
}

export function getCategoryAddJsonKey() {
  return ['category.add.json'] as const
}

export function getCategoryAssignJsonKey() {
  return ['category.assign.json'] as const
}

export function getCategoryCountJsonKey() {
  return ['category.count.json'] as const
}

export function getCategoryDeleteJsonKey() {
  return ['category.delete.json'] as const
}

export function getCategoryFindJsonKey() {
  return ['category.find.json'] as const
}

export function getCategoryImageAddJsonKey() {
  return ['category.image.add.json'] as const
}

export function getCategoryImageDeleteJsonKey() {
  return ['category.image.delete.json'] as const
}

export function getCategoryInfoJsonKey() {
  return ['category.info.json'] as const
}

export function getCategoryListJsonKey() {
  return ['category.list.json'] as const
}

export function getCategoryUnassignJsonKey() {
  return ['category.unassign.json'] as const
}

export function getCategoryUpdateJsonKey() {
  return ['category.update.json'] as const
}

export function getCustomerAddJsonKey() {
  return ['customer.add.json'] as const
}

export function getCustomerAttributeListJsonKey() {
  return ['customer.attribute.list.json'] as const
}

export function getCustomerCountJsonKey() {
  return ['customer.count.json'] as const
}

export function getCustomerFindJsonKey() {
  return ['customer.find.json'] as const
}

export function getCustomerGroupAddJsonKey() {
  return ['customer.group.add.json'] as const
}

export function getCustomerGroupListJsonKey() {
  return ['customer.group.list.json'] as const
}

export function getCustomerInfoJsonKey() {
  return ['customer.info.json'] as const
}

export function getCustomerListJsonKey() {
  return ['customer.list.json'] as const
}

export function getCustomerUpdateJsonKey() {
  return ['customer.update.json'] as const
}

export function getOrderAbandonedListJsonKey() {
  return ['order.abandoned.list.json'] as const
}

export function getOrderAddJsonKey() {
  return ['order.add.json'] as const
}

export function getOrderCountJsonKey() {
  return ['order.count.json'] as const
}

export function getOrderFinancialStatusListJsonKey() {
  return ['order.financial_status.list.json'] as const
}

export function getOrderFindJsonKey() {
  return ['order.find.json'] as const
}

export function getOrderFulfillmentStatusListJsonKey() {
  return ['order.fulfillment_status.list.json'] as const
}

export function getOrderInfoJsonKey() {
  return ['order.info.json'] as const
}

export function getOrderListJsonKey() {
  return ['order.list.json'] as const
}

export function getOrderPreestimateShippingListJsonKey() {
  return ['order.preestimate_shipping.list.json'] as const
}

export function getOrderRefundAddJsonKey() {
  return ['order.refund.add.json'] as const
}

export function getOrderShipmentAddJsonKey() {
  return ['order.shipment.add.json'] as const
}

export function getOrderShipmentDeleteJsonKey() {
  return ['order.shipment.delete.json'] as const
}

export function getOrderShipmentInfoJsonKey() {
  return ['order.shipment.info.json'] as const
}

export function getOrderShipmentListJsonKey() {
  return ['order.shipment.list.json'] as const
}

export function getOrderShipmentTrackingAddJsonKey() {
  return ['order.shipment.tracking.add.json'] as const
}

export function getOrderShipmentUpdateJsonKey() {
  return ['order.shipment.update.json'] as const
}

export function getOrderStatusListJsonKey() {
  return ['order.status.list.json'] as const
}

export function getOrderTransactionListJsonKey() {
  return ['order.transaction.list.json'] as const
}

export function getOrderUpdateJsonKey() {
  return ['order.update.json'] as const
}

export function getProductAddJsonKey() {
  return ['product.add.json'] as const
}

export function getProductAttributeListJsonKey() {
  return ['product.attribute.list.json'] as const
}

export function getProductAttributeValueSetJsonKey() {
  return ['product.attribute.value.set.json'] as const
}

export function getProductAttributeValueUnsetJsonKey() {
  return ['product.attribute.value.unset.json'] as const
}

export function getProductBrandListJsonKey() {
  return ['product.brand.list.json'] as const
}

export function getProductChildItemFindJsonKey() {
  return ['product.child_item.find.json'] as const
}

export function getProductChildItemInfoJsonKey() {
  return ['product.child_item.info.json'] as const
}

export function getProductChildItemListJsonKey() {
  return ['product.child_item.list.json'] as const
}

export function getProductCountJsonKey() {
  return ['product.count.json'] as const
}

export function getProductCurrencyAddJsonKey() {
  return ['product.currency.add.json'] as const
}

export function getProductCurrencyListJsonKey() {
  return ['product.currency.list.json'] as const
}

export function getProductDeleteJsonKey() {
  return ['product.delete.json'] as const
}

export function getProductFieldsJsonKey() {
  return ['product.fields.json'] as const
}

export function getProductFindJsonKey() {
  return ['product.find.json'] as const
}

export function getProductImageAddJsonKey() {
  return ['product.image.add.json'] as const
}

export function getProductImageDeleteJsonKey() {
  return ['product.image.delete.json'] as const
}

export function getProductImageUpdateJsonKey() {
  return ['product.image.update.json'] as const
}

export function getProductInfoJsonKey() {
  return ['product.info.json'] as const
}

export function getProductListJsonKey() {
  return ['product.list.json'] as const
}

export function getProductManufacturerAddJsonKey() {
  return ['product.manufacturer.add.json'] as const
}

export function getProductOptionAddJsonKey() {
  return ['product.option.add.json'] as const
}

export function getProductOptionAssignJsonKey() {
  return ['product.option.assign.json'] as const
}

export function getProductOptionListJsonKey() {
  return ['product.option.list.json'] as const
}

export function getProductOptionValueAddJsonKey() {
  return ['product.option.value.add.json'] as const
}

export function getProductOptionValueAssignJsonKey() {
  return ['product.option.value.assign.json'] as const
}

export function getProductOptionValueUpdateJsonKey() {
  return ['product.option.value.update.json'] as const
}

export function getProductPriceAddJsonKey() {
  return ['product.price.add.json'] as const
}

export function getProductPriceDeleteJsonKey() {
  return ['product.price.delete.json'] as const
}

export function getProductPriceUpdateJsonKey() {
  return ['product.price.update.json'] as const
}

export function getProductReviewListJsonKey() {
  return ['product.review.list.json'] as const
}

export function getProductStoreAssignJsonKey() {
  return ['product.store.assign.json'] as const
}

export function getProductTaxAddJsonKey() {
  return ['product.tax.add.json'] as const
}

export function getProductUpdateJsonKey() {
  return ['product.update.json'] as const
}

export function getProductVariantAddJsonKey() {
  return ['product.variant.add.json'] as const
}

export function getProductVariantCountJsonKey() {
  return ['product.variant.count.json'] as const
}

export function getProductVariantDeleteJsonKey() {
  return ['product.variant.delete.json'] as const
}

export function getProductVariantImageAddJsonKey() {
  return ['product.variant.image.add.json'] as const
}

export function getProductVariantImageDeleteJsonKey() {
  return ['product.variant.image.delete.json'] as const
}

export function getProductVariantInfoJsonKey() {
  return ['product.variant.info.json'] as const
}

export function getProductVariantListJsonKey() {
  return ['product.variant.list.json'] as const
}

export function getProductVariantPriceAddJsonKey() {
  return ['product.variant.price.add.json'] as const
}

export function getProductVariantPriceDeleteJsonKey() {
  return ['product.variant.price.delete.json'] as const
}

export function getProductVariantPriceUpdateJsonKey() {
  return ['product.variant.price.update.json'] as const
}

export function getProductVariantUpdateJsonKey() {
  return ['product.variant.update.json'] as const
}

export function getSubscriberListJsonKey() {
  return ['subscriber.list.json'] as const
}

export function getTaxClassInfoJsonKey() {
  return ['tax.class.info.json'] as const
}

export function getWebhookCountJsonKey() {
  return ['webhook.count.json'] as const
}

export function getWebhookCreateJsonKey() {
  return ['webhook.create.json'] as const
}

export function getWebhookDeleteJsonKey() {
  return ['webhook.delete.json'] as const
}

export function getWebhookEventsJsonKey() {
  return ['webhook.events.json'] as const
}

export function getWebhookListJsonKey() {
  return ['webhook.list.json'] as const
}

export function getWebhookUpdateJsonKey() {
  return ['webhook.update.json'] as const
}

export function getPostAccountCartAddJsonKey() {
  return ['account.cart.add.json', '/account.cart.add.json', 'POST'] as const
}

export function usePostAccountCartAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['account.cart.add.json']['post']>[0]
      options?: Parameters<(typeof client)['account.cart.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCartAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['account.cart.add.json']['post']>[0]
        options?: Parameters<(typeof client)['account.cart.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['account.cart.add.json']['post']>[0]
            options?: Parameters<(typeof client)['account.cart.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['account.cart.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCartListJsonKey(
  options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account.cart.list.json', '/account.cart.list.json', keyArgs] as const
}

export function useGetAccountCartListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCartListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.cart.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCartListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCartListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.cart.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountConfigUpdateJsonKey() {
  return ['account.config.update.json', '/account.config.update.json', 'PUT'] as const
}

export function usePutAccountConfigUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['account.config.update.json']['put']>[0]
      options?: Parameters<(typeof client)['account.config.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountConfigUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['account.config.update.json']['put']>[0]
        options?: Parameters<(typeof client)['account.config.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['account.config.update.json']['put']>[0]
            options?: Parameters<(typeof client)['account.config.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['account.config.update.json'].put(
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

export function getGetAccountFailedWebhooksJsonKey(
  options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account.failed_webhooks.json', '/account.failed_webhooks.json', keyArgs] as const
}

export function useGetAccountFailedWebhooksJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountFailedWebhooksJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.failed_webhooks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountFailedWebhooksJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountFailedWebhooksJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.failed_webhooks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountSupportedPlatformsJsonKey() {
  return ['account.supported_platforms.json', '/account.supported_platforms.json'] as const
}

export function useGetAccountSupportedPlatformsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.supported_platforms.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSupportedPlatformsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.supported_platforms.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountSupportedPlatformsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['account.supported_platforms.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountSupportedPlatformsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['account.supported_platforms.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAttributeAddJsonKey() {
  return ['attribute.add.json', '/attribute.add.json', 'POST'] as const
}

export function usePostAttributeAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.add.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.add.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.add.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAttributeAssignGroupJsonKey() {
  return ['attribute.assign.group.json', '/attribute.assign.group.json', 'POST'] as const
}

export function usePostAttributeAssignGroupJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.assign.group.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.assign.group.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeAssignGroupJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.assign.group.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.assign.group.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.assign.group.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.assign.group.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.assign.group.json'].post(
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

export function getPostAttributeAssignSetJsonKey() {
  return ['attribute.assign.set.json', '/attribute.assign.set.json', 'POST'] as const
}

export function usePostAttributeAssignSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.assign.set.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.assign.set.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeAssignSetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.assign.set.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.assign.set.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.assign.set.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.assign.set.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.assign.set.json'].post(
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

export function getGetAttributeAttributesetListJsonKey(
  options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.attributeset.list.json', '/attribute.attributeset.list.json', keyArgs] as const
}

export function useGetAttributeAttributesetListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeAttributesetListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.attributeset.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeAttributesetListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeAttributesetListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.attributeset.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributeCountJsonKey(
  options?: Parameters<(typeof client)['attribute.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.count.json', '/attribute.count.json', keyArgs] as const
}

export function useGetAttributeCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAttributeDeleteJsonKey() {
  return ['attribute.delete.json', '/attribute.delete.json', 'DELETE'] as const
}

export function useDeleteAttributeDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['attribute.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAttributeDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['attribute.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['attribute.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.delete.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttributeGroupListJsonKey(
  options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.group.list.json', '/attribute.group.list.json', keyArgs] as const
}

export function useGetAttributeGroupListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeGroupListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.group.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeGroupListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeGroupListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.group.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributeInfoJsonKey(
  options: Parameters<(typeof client)['attribute.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.info.json', '/attribute.info.json', keyArgs] as const
}

export function useGetAttributeInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['attribute.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['attribute.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributeListJsonKey(
  options?: Parameters<(typeof client)['attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.list.json', '/attribute.list.json', keyArgs] as const
}

export function useGetAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAttributeTypeListJsonKey() {
  return ['attribute.type.list.json', '/attribute.type.list.json'] as const
}

export function useGetAttributeTypeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.type.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeTypeListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.type.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttributeTypeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['attribute.type.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttributeTypeListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['attribute.type.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAttributeUnassignGroupJsonKey() {
  return ['attribute.unassign.group.json', '/attribute.unassign.group.json', 'POST'] as const
}

export function usePostAttributeUnassignGroupJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeUnassignGroupJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.unassign.group.json'].post(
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

export function getPostAttributeUnassignSetJsonKey() {
  return ['attribute.unassign.set.json', '/attribute.unassign.set.json', 'POST'] as const
}

export function usePostAttributeUnassignSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeUnassignSetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.unassign.set.json'].post(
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

export function getPostAttributeUpdateJsonKey() {
  return ['attribute.update.json', '/attribute.update.json', 'POST'] as const
}

export function usePostAttributeUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['attribute.update.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.update.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttributeUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['attribute.update.json']['post']>[0]
        options: Parameters<(typeof client)['attribute.update.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['attribute.update.json']['post']>[0]
            options: Parameters<(typeof client)['attribute.update.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['attribute.update.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBasketInfoJsonKey(
  options: Parameters<(typeof client)['basket.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['basket.info.json', '/basket.info.json', keyArgs] as const
}

export function useGetBasketInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['basket.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBasketInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['basket.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBasketInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['basket.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBasketInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['basket.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBasketItemAddJsonKey() {
  return ['basket.item.add.json', '/basket.item.add.json', 'POST'] as const
}

export function usePostBasketItemAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['basket.item.add.json']['post']>[0]
      options: Parameters<(typeof client)['basket.item.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBasketItemAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['basket.item.add.json']['post']>[0]
        options: Parameters<(typeof client)['basket.item.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['basket.item.add.json']['post']>[0]
            options: Parameters<(typeof client)['basket.item.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['basket.item.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBasketLiveShippingServiceCreateJsonKey() {
  return [
    'basket.live_shipping_service.create.json',
    '/basket.live_shipping_service.create.json',
    'POST',
  ] as const
}

export function usePostBasketLiveShippingServiceCreateJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[0]
      options: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBasketLiveShippingServiceCreateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[0]
        options: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[1]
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
              (typeof client)['basket.live_shipping_service.create.json']['post']
            >[0]
            options: Parameters<
              (typeof client)['basket.live_shipping_service.create.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['basket.live_shipping_service.create.json'].post(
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

export function getDeleteBasketLiveShippingServiceDeleteJsonKey() {
  return [
    'basket.live_shipping_service.delete.json',
    '/basket.live_shipping_service.delete.json',
    'DELETE',
  ] as const
}

export function useDeleteBasketLiveShippingServiceDeleteJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['basket.live_shipping_service.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['basket.live_shipping_service.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBasketLiveShippingServiceDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['basket.live_shipping_service.delete.json']['delete']>[0]
        options: Parameters<
          (typeof client)['basket.live_shipping_service.delete.json']['delete']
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
              (typeof client)['basket.live_shipping_service.delete.json']['delete']
            >[0]
            options: Parameters<
              (typeof client)['basket.live_shipping_service.delete.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['basket.live_shipping_service.delete.json'].delete(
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

export function getGetBasketLiveShippingServiceListJsonKey(
  options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'basket.live_shipping_service.list.json',
    '/basket.live_shipping_service.list.json',
    keyArgs,
  ] as const
}

export function useGetBasketLiveShippingServiceListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBasketLiveShippingServiceListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['basket.live_shipping_service.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBasketLiveShippingServiceListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBasketLiveShippingServiceListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['basket.live_shipping_service.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBridgeDeleteJsonKey() {
  return ['bridge.delete.json', '/bridge.delete.json', 'POST'] as const
}

export function usePostBridgeDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['bridge.delete.json']['post']>[0]
      options?: Parameters<(typeof client)['bridge.delete.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBridgeDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['bridge.delete.json']['post']>[0]
        options?: Parameters<(typeof client)['bridge.delete.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['bridge.delete.json']['post']>[0]
            options?: Parameters<(typeof client)['bridge.delete.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['bridge.delete.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBridgeDownloadFileKey(
  options?: Parameters<(typeof client)['bridge.download.file']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bridge.download.file', '/bridge.download.file', keyArgs] as const
}

export function useGetBridgeDownloadFile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['bridge.download.file']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBridgeDownloadFileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['bridge.download.file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBridgeDownloadFile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['bridge.download.file']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBridgeDownloadFileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['bridge.download.file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBridgeUpdateJsonKey() {
  return ['bridge.update.json', '/bridge.update.json', 'POST'] as const
}

export function usePostBridgeUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['bridge.update.json']['post']>[0]
      options?: Parameters<(typeof client)['bridge.update.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBridgeUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['bridge.update.json']['post']>[0]
        options?: Parameters<(typeof client)['bridge.update.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['bridge.update.json']['post']>[0]
            options?: Parameters<(typeof client)['bridge.update.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['bridge.update.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCartBridgeJsonKey() {
  return ['cart.bridge.json', '/cart.bridge.json'] as const
}

export function useGetCartBridgeJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.bridge.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartBridgeJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.bridge.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartBridgeJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.bridge.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartBridgeJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.bridge.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartCatalogPriceRulesCountJsonKey() {
  return ['cart.catalog_price_rules.count.json', '/cart.catalog_price_rules.count.json'] as const
}

export function useGetCartCatalogPriceRulesCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.catalog_price_rules.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCatalogPriceRulesCountJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['cart.catalog_price_rules.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartCatalogPriceRulesCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.catalog_price_rules.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCatalogPriceRulesCountJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['cart.catalog_price_rules.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartCatalogPriceRulesListJsonKey(
  options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cart.catalog_price_rules.list.json',
    '/cart.catalog_price_rules.list.json',
    keyArgs,
  ] as const
}

export function useGetCartCatalogPriceRulesListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCatalogPriceRulesListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['cart.catalog_price_rules.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartCatalogPriceRulesListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCatalogPriceRulesListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['cart.catalog_price_rules.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCartClearCacheJsonKey() {
  return ['cart.clear_cache.json', '/cart.clear_cache.json', 'POST'] as const
}

export function usePostCartClearCacheJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.clear_cache.json']['post']>[0]
      options: Parameters<(typeof client)['cart.clear_cache.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartClearCacheJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.clear_cache.json']['post']>[0]
        options: Parameters<(typeof client)['cart.clear_cache.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.clear_cache.json']['post']>[0]
            options: Parameters<(typeof client)['cart.clear_cache.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.clear_cache.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCartConfigJsonKey(
  options?: Parameters<(typeof client)['cart.config.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.config.json', '/cart.config.json', keyArgs] as const
}

export function useGetCartConfigJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.config.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartConfigJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.config.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartConfigJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.config.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartConfigJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.config.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCartConfigUpdateJsonKey() {
  return ['cart.config.update.json', '/cart.config.update.json', 'PUT'] as const
}

export function usePutCartConfigUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['cart.config.update.json']['put']>[0]
      options?: Parameters<(typeof client)['cart.config.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCartConfigUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['cart.config.update.json']['put']>[0]
        options?: Parameters<(typeof client)['cart.config.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['cart.config.update.json']['put']>[0]
            options?: Parameters<(typeof client)['cart.config.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.config.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCartCouponAddJsonKey() {
  return ['cart.coupon.add.json', '/cart.coupon.add.json', 'POST'] as const
}

export function usePostCartCouponAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['cart.coupon.add.json']['post']>[0]
      options?: Parameters<(typeof client)['cart.coupon.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartCouponAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['cart.coupon.add.json']['post']>[0]
        options?: Parameters<(typeof client)['cart.coupon.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['cart.coupon.add.json']['post']>[0]
            options?: Parameters<(typeof client)['cart.coupon.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.coupon.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCartCouponConditionAddJsonKey() {
  return ['cart.coupon.condition.add.json', '/cart.coupon.condition.add.json', 'POST'] as const
}

export function usePostCartCouponConditionAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[0]
      options: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartCouponConditionAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[0]
        options: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[0]
            options: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.coupon.condition.add.json'].post(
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

export function getGetCartCouponCountJsonKey(
  options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.coupon.count.json', '/cart.coupon.count.json', keyArgs] as const
}

export function useGetCartCouponCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCouponCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.coupon.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartCouponCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCouponCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.coupon.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCartCouponDeleteJsonKey() {
  return ['cart.coupon.delete.json', '/cart.coupon.delete.json', 'DELETE'] as const
}

export function useDeleteCartCouponDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCartCouponDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.coupon.delete.json'].delete(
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

export function getGetCartCouponListJsonKey(
  options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.coupon.list.json', '/cart.coupon.list.json', keyArgs] as const
}

export function useGetCartCouponListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCouponListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.coupon.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartCouponListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartCouponListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.coupon.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCartCreateJsonKey() {
  return ['cart.create.json', '/cart.create.json', 'POST'] as const
}

export function usePostCartCreateJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.create.json']['post']>[0]
      options: Parameters<(typeof client)['cart.create.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartCreateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.create.json']['post']>[0]
        options: Parameters<(typeof client)['cart.create.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.create.json']['post']>[0]
            options: Parameters<(typeof client)['cart.create.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.create.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCartDeleteJsonKey() {
  return ['cart.delete.json', '/cart.delete.json', 'DELETE'] as const
}

export function useDeleteCartDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.delete.json']['delete']>[0]
      options?: Parameters<(typeof client)['cart.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCartDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.delete.json']['delete']>[0]
        options?: Parameters<(typeof client)['cart.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.delete.json']['delete']>[0]
            options?: Parameters<(typeof client)['cart.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.delete.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCartDisconnectJsonKey(
  options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.disconnect.json', '/cart.disconnect.json', keyArgs] as const
}

export function useGetCartDisconnectJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartDisconnectJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.disconnect.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartDisconnectJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartDisconnectJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.disconnect.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCartGiftcardAddJsonKey() {
  return ['cart.giftcard.add.json', '/cart.giftcard.add.json', 'POST'] as const
}

export function usePostCartGiftcardAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[0]
      options: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartGiftcardAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[0]
        options: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[0]
            options: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.giftcard.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCartGiftcardCountJsonKey(
  options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.giftcard.count.json', '/cart.giftcard.count.json', keyArgs] as const
}

export function useGetCartGiftcardCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartGiftcardCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.giftcard.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartGiftcardCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartGiftcardCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.giftcard.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartGiftcardListJsonKey(
  options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.giftcard.list.json', '/cart.giftcard.list.json', keyArgs] as const
}

export function useGetCartGiftcardListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartGiftcardListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.giftcard.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartGiftcardListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartGiftcardListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.giftcard.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartInfoJsonKey(
  options?: Parameters<(typeof client)['cart.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.info.json', '/cart.info.json', keyArgs] as const
}

export function useGetCartInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartListJsonKey() {
  return ['cart.list.json', '/cart.list.json'] as const
}

export function useGetCartListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartListJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartListJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartMetaDataListJsonKey(
  options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.meta_data.list.json', '/cart.meta_data.list.json', keyArgs] as const
}

export function useGetCartMetaDataListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartMetaDataListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.meta_data.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartMetaDataListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartMetaDataListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.meta_data.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCartMetaDataSetJsonKey() {
  return ['cart.meta_data.set.json', '/cart.meta_data.set.json', 'POST'] as const
}

export function usePostCartMetaDataSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[0]
      options: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartMetaDataSetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[0]
        options: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[0]
            options: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.meta_data.set.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCartMetaDataUnsetJsonKey() {
  return ['cart.meta_data.unset.json', '/cart.meta_data.unset.json', 'DELETE'] as const
}

export function useDeleteCartMetaDataUnsetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCartMetaDataUnsetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[0]
        options: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[0]
            options: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.meta_data.unset.json'].delete(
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

export function getGetCartMethodsJsonKey() {
  return ['cart.methods.json', '/cart.methods.json'] as const
}

export function useGetCartMethodsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.methods.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartMethodsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.methods.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartMethodsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.methods.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCartMethodsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.methods.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartPluginListJsonKey(
  options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.plugin.list.json', '/cart.plugin.list.json', keyArgs] as const
}

export function useGetCartPluginListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartPluginListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.plugin.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartPluginListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartPluginListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.plugin.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCartScriptAddJsonKey() {
  return ['cart.script.add.json', '/cart.script.add.json', 'POST'] as const
}

export function usePostCartScriptAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.script.add.json']['post']>[0]
      options?: Parameters<(typeof client)['cart.script.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCartScriptAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.script.add.json']['post']>[0]
        options?: Parameters<(typeof client)['cart.script.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.script.add.json']['post']>[0]
            options?: Parameters<(typeof client)['cart.script.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.script.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCartScriptDeleteJsonKey() {
  return ['cart.script.delete.json', '/cart.script.delete.json', 'DELETE'] as const
}

export function useDeleteCartScriptDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['cart.script.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.script.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCartScriptDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['cart.script.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['cart.script.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['cart.script.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['cart.script.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['cart.script.delete.json'].delete(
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

export function getGetCartScriptListJsonKey(
  options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.script.list.json', '/cart.script.list.json', keyArgs] as const
}

export function useGetCartScriptListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartScriptListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.script.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartScriptListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartScriptListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.script.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartShippingZonesListJsonKey(
  options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.shipping_zones.list.json', '/cart.shipping_zones.list.json', keyArgs] as const
}

export function useGetCartShippingZonesListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartShippingZonesListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.shipping_zones.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartShippingZonesListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartShippingZonesListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.shipping_zones.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCartValidateJsonKey(
  options?: Parameters<(typeof client)['cart.validate.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.validate.json', '/cart.validate.json', keyArgs] as const
}

export function useGetCartValidateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.validate.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartValidateJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.validate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCartValidateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cart.validate.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCartValidateJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cart.validate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCategoryAddJsonKey() {
  return ['category.add.json', '/category.add.json', 'POST'] as const
}

export function usePostCategoryAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.add.json']['post']>[0]
      options: Parameters<(typeof client)['category.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoryAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.add.json']['post']>[0]
        options: Parameters<(typeof client)['category.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.add.json']['post']>[0]
            options: Parameters<(typeof client)['category.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCategoryAssignJsonKey() {
  return ['category.assign.json', '/category.assign.json', 'POST'] as const
}

export function usePostCategoryAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.assign.json']['post']>[0]
      options: Parameters<(typeof client)['category.assign.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoryAssignJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.assign.json']['post']>[0]
        options: Parameters<(typeof client)['category.assign.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.assign.json']['post']>[0]
            options: Parameters<(typeof client)['category.assign.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.assign.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoryCountJsonKey(
  options?: Parameters<(typeof client)['category.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.count.json', '/category.count.json', keyArgs] as const
}

export function useGetCategoryCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['category.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoryCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['category.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCategoryDeleteJsonKey() {
  return ['category.delete.json', '/category.delete.json', 'DELETE'] as const
}

export function useDeleteCategoryDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['category.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCategoryDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['category.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['category.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.delete.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoryFindJsonKey(
  options: Parameters<(typeof client)['category.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.find.json', '/category.find.json', keyArgs] as const
}

export function useGetCategoryFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['category.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoryFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['category.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCategoryImageAddJsonKey() {
  return ['category.image.add.json', '/category.image.add.json', 'POST'] as const
}

export function usePostCategoryImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.image.add.json']['post']>[0]
      options: Parameters<(typeof client)['category.image.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoryImageAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.image.add.json']['post']>[0]
        options: Parameters<(typeof client)['category.image.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.image.add.json']['post']>[0]
            options: Parameters<(typeof client)['category.image.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.image.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCategoryImageDeleteJsonKey() {
  return ['category.image.delete.json', '/category.image.delete.json', 'DELETE'] as const
}

export function useDeleteCategoryImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['category.image.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCategoryImageDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.image.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['category.image.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.image.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['category.image.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.image.delete.json'].delete(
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

export function getGetCategoryInfoJsonKey(
  options: Parameters<(typeof client)['category.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.info.json', '/category.info.json', keyArgs] as const
}

export function useGetCategoryInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['category.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoryInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['category.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCategoryListJsonKey(
  options?: Parameters<(typeof client)['category.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.list.json', '/category.list.json', keyArgs] as const
}

export function useGetCategoryListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['category.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoryListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['category.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoryListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['category.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCategoryUnassignJsonKey() {
  return ['category.unassign.json', '/category.unassign.json', 'POST'] as const
}

export function usePostCategoryUnassignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.unassign.json']['post']>[0]
      options: Parameters<(typeof client)['category.unassign.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoryUnassignJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.unassign.json']['post']>[0]
        options: Parameters<(typeof client)['category.unassign.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.unassign.json']['post']>[0]
            options: Parameters<(typeof client)['category.unassign.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.unassign.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCategoryUpdateJsonKey() {
  return ['category.update.json', '/category.update.json', 'PUT'] as const
}

export function usePutCategoryUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['category.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['category.update.json']['put']>[0]
      options: Parameters<(typeof client)['category.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCategoryUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['category.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['category.update.json']['put']>[0]
        options: Parameters<(typeof client)['category.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['category.update.json']['put']>[0]
            options: Parameters<(typeof client)['category.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['category.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomerAddJsonKey() {
  return ['customer.add.json', '/customer.add.json', 'POST'] as const
}

export function usePostCustomerAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['customer.add.json']['post']>[0]
      options?: Parameters<(typeof client)['customer.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomerAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['customer.add.json']['post']>[0]
        options?: Parameters<(typeof client)['customer.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['customer.add.json']['post']>[0]
            options?: Parameters<(typeof client)['customer.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['customer.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomerAttributeListJsonKey(
  options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.attribute.list.json', '/customer.attribute.list.json', keyArgs] as const
}

export function useGetCustomerAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomerCountJsonKey(
  options?: Parameters<(typeof client)['customer.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.count.json', '/customer.count.json', keyArgs] as const
}

export function useGetCustomerCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomerFindJsonKey(
  options: Parameters<(typeof client)['customer.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.find.json', '/customer.find.json', keyArgs] as const
}

export function useGetCustomerFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCustomerGroupAddJsonKey() {
  return ['customer.group.add.json', '/customer.group.add.json', 'POST'] as const
}

export function usePostCustomerGroupAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['customer.group.add.json']['post']>[0]
      options: Parameters<(typeof client)['customer.group.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomerGroupAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['customer.group.add.json']['post']>[0]
        options: Parameters<(typeof client)['customer.group.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['customer.group.add.json']['post']>[0]
            options: Parameters<(typeof client)['customer.group.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['customer.group.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomerGroupListJsonKey(
  options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.group.list.json', '/customer.group.list.json', keyArgs] as const
}

export function useGetCustomerGroupListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerGroupListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.group.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerGroupListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerGroupListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.group.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomerInfoJsonKey(
  options: Parameters<(typeof client)['customer.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.info.json', '/customer.info.json', keyArgs] as const
}

export function useGetCustomerInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['customer.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomerListJsonKey(
  options?: Parameters<(typeof client)['customer.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.list.json', '/customer.list.json', keyArgs] as const
}

export function useGetCustomerListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomerListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['customer.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomerListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['customer.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomerUpdateJsonKey() {
  return ['customer.update.json', '/customer.update.json', 'PUT'] as const
}

export function usePutCustomerUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['customer.update.json']['put']>[0]
      options: Parameters<(typeof client)['customer.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomerUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['customer.update.json']['put']>[0]
        options: Parameters<(typeof client)['customer.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['customer.update.json']['put']>[0]
            options: Parameters<(typeof client)['customer.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['customer.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrderAbandonedListJsonKey(
  options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.abandoned.list.json', '/order.abandoned.list.json', keyArgs] as const
}

export function useGetOrderAbandonedListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderAbandonedListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.abandoned.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderAbandonedListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderAbandonedListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.abandoned.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderAddJsonKey() {
  return ['order.add.json', '/order.add.json', 'POST'] as const
}

export function usePostOrderAddJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.add.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.add.json']['post']>[0]
        options?: Parameters<(typeof client)['order.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.add.json']['post']>[0]
            options?: Parameters<(typeof client)['order.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrderCountJsonKey(
  options?: Parameters<(typeof client)['order.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.count.json', '/order.count.json', keyArgs] as const
}

export function useGetOrderCountJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.count.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderCountJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.count.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderFinancialStatusListJsonKey() {
  return ['order.financial_status.list.json', '/order.financial_status.list.json'] as const
}

export function useGetOrderFinancialStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.financial_status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFinancialStatusListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.financial_status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderFinancialStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.financial_status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFinancialStatusListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.financial_status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderFindJsonKey(
  options?: Parameters<(typeof client)['order.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.find.json', '/order.find.json', keyArgs] as const
}

export function useGetOrderFindJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.find.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderFindJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.find.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderFulfillmentStatusListJsonKey() {
  return ['order.fulfillment_status.list.json', '/order.fulfillment_status.list.json'] as const
}

export function useGetOrderFulfillmentStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.fulfillment_status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFulfillmentStatusListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['order.fulfillment_status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderFulfillmentStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.fulfillment_status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderFulfillmentStatusListJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['order.fulfillment_status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderInfoJsonKey(
  options?: Parameters<(typeof client)['order.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.info.json', '/order.info.json', keyArgs] as const
}

export function useGetOrderInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.info.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.info.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderListJsonKey(
  options?: Parameters<(typeof client)['order.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.list.json', '/order.list.json', keyArgs] as const
}

export function useGetOrderListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderPreestimateShippingListJsonKey() {
  return [
    'order.preestimate_shipping.list.json',
    '/order.preestimate_shipping.list.json',
    'POST',
  ] as const
}

export function usePostOrderPreestimateShippingListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[0]
      options?: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderPreestimateShippingListJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[0]
        options?: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[0]
            options?: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.preestimate_shipping.list.json'].post(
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

export function getPostOrderRefundAddJsonKey() {
  return ['order.refund.add.json', '/order.refund.add.json', 'POST'] as const
}

export function usePostOrderRefundAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.refund.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.refund.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderRefundAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.refund.add.json']['post']>[0]
        options?: Parameters<(typeof client)['order.refund.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.refund.add.json']['post']>[0]
            options?: Parameters<(typeof client)['order.refund.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.refund.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrderShipmentAddJsonKey() {
  return ['order.shipment.add.json', '/order.shipment.add.json', 'POST'] as const
}

export function usePostOrderShipmentAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.shipment.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.shipment.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderShipmentAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.shipment.add.json']['post']>[0]
        options?: Parameters<(typeof client)['order.shipment.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.shipment.add.json']['post']>[0]
            options?: Parameters<(typeof client)['order.shipment.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.shipment.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrderShipmentDeleteJsonKey() {
  return ['order.shipment.delete.json', '/order.shipment.delete.json', 'DELETE'] as const
}

export function useDeleteOrderShipmentDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrderShipmentDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.shipment.delete.json'].delete(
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

export function getGetOrderShipmentInfoJsonKey(
  options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.shipment.info.json', '/order.shipment.info.json', keyArgs] as const
}

export function useGetOrderShipmentInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderShipmentInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.shipment.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderShipmentInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderShipmentInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.shipment.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderShipmentListJsonKey(
  options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.shipment.list.json', '/order.shipment.list.json', keyArgs] as const
}

export function useGetOrderShipmentListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderShipmentListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.shipment.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderShipmentListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderShipmentListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.shipment.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrderShipmentTrackingAddJsonKey() {
  return ['order.shipment.tracking.add.json', '/order.shipment.tracking.add.json', 'POST'] as const
}

export function usePostOrderShipmentTrackingAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrderShipmentTrackingAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[0]
        options?: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[0]
            options?: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.shipment.tracking.add.json'].post(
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

export function getPutOrderShipmentUpdateJsonKey() {
  return ['order.shipment.update.json', '/order.shipment.update.json', 'PUT'] as const
}

export function usePutOrderShipmentUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['order.shipment.update.json']['put']>[0]
      options?: Parameters<(typeof client)['order.shipment.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrderShipmentUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['order.shipment.update.json']['put']>[0]
        options?: Parameters<(typeof client)['order.shipment.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['order.shipment.update.json']['put']>[0]
            options?: Parameters<(typeof client)['order.shipment.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.shipment.update.json'].put(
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

export function getGetOrderStatusListJsonKey(
  options?: Parameters<(typeof client)['order.status.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.status.list.json', '/order.status.list.json', keyArgs] as const
}

export function useGetOrderStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderStatusListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderStatusListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['order.status.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderStatusListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.status.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrderTransactionListJsonKey(
  options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.transaction.list.json', '/order.transaction.list.json', keyArgs] as const
}

export function useGetOrderTransactionListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderTransactionListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.transaction.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrderTransactionListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrderTransactionListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['order.transaction.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrderUpdateJsonKey() {
  return ['order.update.json', '/order.update.json', 'PUT'] as const
}

export function usePutOrderUpdateJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.update.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['order.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['order.update.json']['put']>[0]
      options: Parameters<(typeof client)['order.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrderUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['order.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['order.update.json']['put']>[0]
        options: Parameters<(typeof client)['order.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['order.update.json']['put']>[0]
            options: Parameters<(typeof client)['order.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['order.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductAddJsonKey() {
  return ['product.add.json', '/product.add.json', 'POST'] as const
}

export function usePostProductAddJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.add.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductAttributeListJsonKey(
  options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.attribute.list.json', '/product.attribute.list.json', keyArgs] as const
}

export function useGetProductAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductAttributeListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductAttributeListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.attribute.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductAttributeValueSetJsonKey() {
  return ['product.attribute.value.set.json', '/product.attribute.value.set.json', 'POST'] as const
}

export function usePostProductAttributeValueSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[0]
      options: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductAttributeValueSetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[0]
        options: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[0]
            options: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.attribute.value.set.json'].post(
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

export function getPostProductAttributeValueUnsetJsonKey() {
  return [
    'product.attribute.value.unset.json',
    '/product.attribute.value.unset.json',
    'POST',
  ] as const
}

export function usePostProductAttributeValueUnsetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[0]
      options: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductAttributeValueUnsetJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[0]
        options: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[0]
            options: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.attribute.value.unset.json'].post(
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

export function getGetProductBrandListJsonKey(
  options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.brand.list.json', '/product.brand.list.json', keyArgs] as const
}

export function useGetProductBrandListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductBrandListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.brand.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductBrandListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductBrandListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.brand.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductChildItemFindJsonKey(
  options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.find.json', '/product.child_item.find.json', keyArgs] as const
}

export function useGetProductChildItemFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductChildItemFindJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductChildItemInfoJsonKey(
  options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.info.json', '/product.child_item.info.json', keyArgs] as const
}

export function useGetProductChildItemInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductChildItemInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductChildItemListJsonKey(
  options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.list.json', '/product.child_item.list.json', keyArgs] as const
}

export function useGetProductChildItemListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductChildItemListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductChildItemListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.child_item.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductCountJsonKey(
  options?: Parameters<(typeof client)['product.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.count.json', '/product.count.json', keyArgs] as const
}

export function useGetProductCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductCurrencyAddJsonKey() {
  return ['product.currency.add.json', '/product.currency.add.json', 'POST'] as const
}

export function usePostProductCurrencyAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.currency.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.currency.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductCurrencyAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.currency.add.json']['post']>[0]
        options: Parameters<(typeof client)['product.currency.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.currency.add.json']['post']>[0]
            options: Parameters<(typeof client)['product.currency.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.currency.add.json'].post(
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

export function getGetProductCurrencyListJsonKey(
  options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.currency.list.json', '/product.currency.list.json', keyArgs] as const
}

export function useGetProductCurrencyListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductCurrencyListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.currency.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductCurrencyListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductCurrencyListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.currency.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProductDeleteJsonKey() {
  return ['product.delete.json', '/product.delete.json', 'DELETE'] as const
}

export function useDeleteProductDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.delete.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductFieldsJsonKey() {
  return ['product.fields.json', '/product.fields.json'] as const
}

export function useGetProductFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductFieldsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProductFieldsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductFindJsonKey(
  options: Parameters<(typeof client)['product.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.find.json', '/product.find.json', keyArgs] as const
}

export function useGetProductFindJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.find.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductFindJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.find.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.find.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductFindJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.find.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductImageAddJsonKey() {
  return ['product.image.add.json', '/product.image.add.json', 'POST'] as const
}

export function usePostProductImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.image.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.image.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductImageAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.image.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.image.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.image.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.image.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.image.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProductImageDeleteJsonKey() {
  return ['product.image.delete.json', '/product.image.delete.json', 'DELETE'] as const
}

export function useDeleteProductImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.image.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductImageDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.image.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.image.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.image.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.image.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.image.delete.json'].delete(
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

export function getPutProductImageUpdateJsonKey() {
  return ['product.image.update.json', '/product.image.update.json', 'PUT'] as const
}

export function usePutProductImageUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.image.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.image.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductImageUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.image.update.json']['put']>[0]
        options: Parameters<(typeof client)['product.image.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.image.update.json']['put']>[0]
            options: Parameters<(typeof client)['product.image.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.image.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductInfoJsonKey(
  options: Parameters<(typeof client)['product.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.info.json', '/product.info.json', keyArgs] as const
}

export function useGetProductInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.info.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductInfoJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.info.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductListJsonKey(
  options?: Parameters<(typeof client)['product.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.list.json', '/product.list.json', keyArgs] as const
}

export function useGetProductListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductManufacturerAddJsonKey() {
  return ['product.manufacturer.add.json', '/product.manufacturer.add.json', 'POST'] as const
}

export function usePostProductManufacturerAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductManufacturerAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[0]
        options: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[0]
            options: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.manufacturer.add.json'].post(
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

export function getPostProductOptionAddJsonKey() {
  return ['product.option.add.json', '/product.option.add.json', 'POST'] as const
}

export function usePostProductOptionAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.option.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductOptionAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.option.add.json']['post']>[0]
        options: Parameters<(typeof client)['product.option.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.option.add.json']['post']>[0]
            options: Parameters<(typeof client)['product.option.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.option.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductOptionAssignJsonKey() {
  return ['product.option.assign.json', '/product.option.assign.json', 'POST'] as const
}

export function usePostProductOptionAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.option.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.assign.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductOptionAssignJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.option.assign.json']['post']>[0]
        options: Parameters<(typeof client)['product.option.assign.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.option.assign.json']['post']>[0]
            options: Parameters<(typeof client)['product.option.assign.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.option.assign.json'].post(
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

export function getGetProductOptionListJsonKey(
  options?: Parameters<(typeof client)['product.option.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.option.list.json', '/product.option.list.json', keyArgs] as const
}

export function useGetProductOptionListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.option.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductOptionListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.option.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductOptionListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.option.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductOptionListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.option.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductOptionValueAddJsonKey() {
  return ['product.option.value.add.json', '/product.option.value.add.json', 'POST'] as const
}

export function usePostProductOptionValueAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.option.value.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.value.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductOptionValueAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.option.value.add.json']['post']>[0]
        options: Parameters<(typeof client)['product.option.value.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.option.value.add.json']['post']>[0]
            options: Parameters<(typeof client)['product.option.value.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.option.value.add.json'].post(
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

export function getPostProductOptionValueAssignJsonKey() {
  return ['product.option.value.assign.json', '/product.option.value.assign.json', 'POST'] as const
}

export function usePostProductOptionValueAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.option.value.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.value.assign.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductOptionValueAssignJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.option.value.assign.json']['post']>[0]
        options: Parameters<(typeof client)['product.option.value.assign.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.option.value.assign.json']['post']>[0]
            options: Parameters<(typeof client)['product.option.value.assign.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.option.value.assign.json'].post(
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

export function getPutProductOptionValueUpdateJsonKey() {
  return ['product.option.value.update.json', '/product.option.value.update.json', 'PUT'] as const
}

export function usePutProductOptionValueUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.option.value.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.option.value.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductOptionValueUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.option.value.update.json']['put']>[0]
        options: Parameters<(typeof client)['product.option.value.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.option.value.update.json']['put']>[0]
            options: Parameters<(typeof client)['product.option.value.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.option.value.update.json'].put(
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

export function getPostProductPriceAddJsonKey() {
  return ['product.price.add.json', '/product.price.add.json', 'POST'] as const
}

export function usePostProductPriceAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.price.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.price.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductPriceAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.price.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.price.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.price.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.price.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.price.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProductPriceDeleteJsonKey() {
  return ['product.price.delete.json', '/product.price.delete.json', 'DELETE'] as const
}

export function useDeleteProductPriceDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.price.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.price.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductPriceDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.price.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.price.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.price.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.price.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.price.delete.json'].delete(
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

export function getPutProductPriceUpdateJsonKey() {
  return ['product.price.update.json', '/product.price.update.json', 'PUT'] as const
}

export function usePutProductPriceUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.price.update.json']['put']>[0]
      options?: Parameters<(typeof client)['product.price.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductPriceUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.price.update.json']['put']>[0]
        options?: Parameters<(typeof client)['product.price.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.price.update.json']['put']>[0]
            options?: Parameters<(typeof client)['product.price.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.price.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductReviewListJsonKey(
  options: Parameters<(typeof client)['product.review.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.review.list.json', '/product.review.list.json', keyArgs] as const
}

export function useGetProductReviewListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.review.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductReviewListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.review.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductReviewListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.review.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductReviewListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.review.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductStoreAssignJsonKey() {
  return ['product.store.assign.json', '/product.store.assign.json', 'POST'] as const
}

export function usePostProductStoreAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.store.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.store.assign.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductStoreAssignJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.store.assign.json']['post']>[0]
        options: Parameters<(typeof client)['product.store.assign.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.store.assign.json']['post']>[0]
            options: Parameters<(typeof client)['product.store.assign.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.store.assign.json'].post(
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

export function getPostProductTaxAddJsonKey() {
  return ['product.tax.add.json', '/product.tax.add.json', 'POST'] as const
}

export function usePostProductTaxAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.tax.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.tax.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductTaxAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.tax.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.tax.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.tax.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.tax.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.tax.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProductUpdateJsonKey() {
  return ['product.update.json', '/product.update.json', 'PUT'] as const
}

export function usePutProductUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.update.json']['put']>[0]
        options: Parameters<(typeof client)['product.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.update.json']['put']>[0]
            options: Parameters<(typeof client)['product.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProductVariantAddJsonKey() {
  return ['product.variant.add.json', '/product.variant.add.json', 'POST'] as const
}

export function usePostProductVariantAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.variant.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductVariantAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.variant.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.variant.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.variant.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.variant.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.add.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProductVariantCountJsonKey(
  options: Parameters<(typeof client)['product.variant.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.count.json', '/product.variant.count.json', keyArgs] as const
}

export function useGetProductVariantCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.variant.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductVariantCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.variant.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteProductVariantDeleteJsonKey() {
  return ['product.variant.delete.json', '/product.variant.delete.json', 'DELETE'] as const
}

export function useDeleteProductVariantDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.variant.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductVariantDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.variant.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.variant.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.variant.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.variant.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.delete.json'].delete(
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

export function getPostProductVariantImageAddJsonKey() {
  return ['product.variant.image.add.json', '/product.variant.image.add.json', 'POST'] as const
}

export function usePostProductVariantImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.variant.image.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.image.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductVariantImageAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.variant.image.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.variant.image.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.variant.image.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.variant.image.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.image.add.json'].post(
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

export function getDeleteProductVariantImageDeleteJsonKey() {
  return [
    'product.variant.image.delete.json',
    '/product.variant.image.delete.json',
    'DELETE',
  ] as const
}

export function useDeleteProductVariantImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductVariantImageDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.image.delete.json'].delete(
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

export function getGetProductVariantInfoJsonKey(
  options: Parameters<(typeof client)['product.variant.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.info.json', '/product.variant.info.json', keyArgs] as const
}

export function useGetProductVariantInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.variant.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductVariantInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['product.variant.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProductVariantListJsonKey(
  options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.list.json', '/product.variant.list.json', keyArgs] as const
}

export function useGetProductVariantListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProductVariantListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProductVariantListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['product.variant.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProductVariantPriceAddJsonKey() {
  return ['product.variant.price.add.json', '/product.variant.price.add.json', 'POST'] as const
}

export function usePostProductVariantPriceAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.variant.price.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.price.add.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProductVariantPriceAddJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.variant.price.add.json']['post']>[0]
        options?: Parameters<(typeof client)['product.variant.price.add.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.variant.price.add.json']['post']>[0]
            options?: Parameters<(typeof client)['product.variant.price.add.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.price.add.json'].post(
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

export function getDeleteProductVariantPriceDeleteJsonKey() {
  return [
    'product.variant.price.delete.json',
    '/product.variant.price.delete.json',
    'DELETE',
  ] as const
}

export function useDeleteProductVariantPriceDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProductVariantPriceDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.price.delete.json'].delete(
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

export function getPutProductVariantPriceUpdateJsonKey() {
  return ['product.variant.price.update.json', '/product.variant.price.update.json', 'PUT'] as const
}

export function usePutProductVariantPriceUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['product.variant.price.update.json']['put']>[0]
      options?: Parameters<(typeof client)['product.variant.price.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductVariantPriceUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['product.variant.price.update.json']['put']>[0]
        options?: Parameters<(typeof client)['product.variant.price.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['product.variant.price.update.json']['put']>[0]
            options?: Parameters<(typeof client)['product.variant.price.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.price.update.json'].put(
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

export function getPutProductVariantUpdateJsonKey() {
  return ['product.variant.update.json', '/product.variant.update.json', 'PUT'] as const
}

export function usePutProductVariantUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['product.variant.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.variant.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProductVariantUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['product.variant.update.json']['put']>[0]
        options: Parameters<(typeof client)['product.variant.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['product.variant.update.json']['put']>[0]
            options: Parameters<(typeof client)['product.variant.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['product.variant.update.json'].put(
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

export function getGetSubscriberListJsonKey(
  options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriber.list.json', '/subscriber.list.json', keyArgs] as const
}

export function useGetSubscriberListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriberListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['subscriber.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSubscriberListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSubscriberListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['subscriber.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTaxClassInfoJsonKey(
  options: Parameters<(typeof client)['tax.class.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax.class.info.json', '/tax.class.info.json', keyArgs] as const
}

export function useGetTaxClassInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tax.class.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxClassInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax.class.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTaxClassInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tax.class.info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTaxClassInfoJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tax.class.info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookCountJsonKey(
  options?: Parameters<(typeof client)['webhook.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook.count.json', '/webhook.count.json', keyArgs] as const
}

export function useGetWebhookCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookCountJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.count.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookCountJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.count.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhookCreateJsonKey() {
  return ['webhook.create.json', '/webhook.create.json', 'POST'] as const
}

export function usePostWebhookCreateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['webhook.create.json']['post']>[0]
      options: Parameters<(typeof client)['webhook.create.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhookCreateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['webhook.create.json']['post']>[0]
        options: Parameters<(typeof client)['webhook.create.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['webhook.create.json']['post']>[0]
            options: Parameters<(typeof client)['webhook.create.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhook.create.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhookDeleteJsonKey() {
  return ['webhook.delete.json', '/webhook.delete.json', 'DELETE'] as const
}

export function useDeleteWebhookDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['webhook.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['webhook.delete.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhookDeleteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['webhook.delete.json']['delete']>[0]
        options: Parameters<(typeof client)['webhook.delete.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['webhook.delete.json']['delete']>[0]
            options: Parameters<(typeof client)['webhook.delete.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhook.delete.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebhookEventsJsonKey() {
  return ['webhook.events.json', '/webhook.events.json'] as const
}

export function useGetWebhookEventsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.events.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhookEventsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookEventsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.events.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebhookEventsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhookListJsonKey(
  options?: Parameters<(typeof client)['webhook.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook.list.json', '/webhook.list.json', keyArgs] as const
}

export function useGetWebhookListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhookListJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['webhook.list.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhookListJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['webhook.list.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWebhookUpdateJsonKey() {
  return ['webhook.update.json', '/webhook.update.json', 'PUT'] as const
}

export function usePutWebhookUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['webhook.update.json']['put']>[0]
      options: Parameters<(typeof client)['webhook.update.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhookUpdateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['webhook.update.json']['put']>[0]
        options: Parameters<(typeof client)['webhook.update.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['webhook.update.json']['put']>[0]
            options: Parameters<(typeof client)['webhook.update.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['webhook.update.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
