import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getPostAccountCartAddJsonMutationKey() {
  return ['account.cart.add.json', '/account.cart.add.json', 'POST'] as const
}

export function getPostAccountCartAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['account.cart.add.json']['post']>[0]
      options?: Parameters<(typeof client)['account.cart.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountCartAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account.cart.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAccountCartAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account.cart.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['account.cart.add.json']['post']>[0]
          options?: Parameters<(typeof client)['account.cart.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountCartAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountCartListJsonQueryKey(
  options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account.cart.list.json', '/account.cart.list.json', keyArgs] as const
}

export function getAccountCartListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCartListJsonQueryKey>
  >({
    queryKey: getAccountCartListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account.cart.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountCartListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account.cart.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountCartListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account.cart.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountCartListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutAccountConfigUpdateJsonMutationKey() {
  return ['account.config.update.json', '/account.config.update.json', 'PUT'] as const
}

export function getPutAccountConfigUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['account.config.update.json']['put']>[0]
      options?: Parameters<(typeof client)['account.config.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountConfigUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['account.config.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAccountConfigUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account.config.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['account.config.update.json']['put']>[0]
          options?: Parameters<(typeof client)['account.config.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAccountConfigUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAccountFailedWebhooksJsonQueryKey(
  options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account.failed_webhooks.json', '/account.failed_webhooks.json', keyArgs] as const
}

export function getAccountFailedWebhooksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountFailedWebhooksJsonQueryKey>
  >({
    queryKey: getAccountFailedWebhooksJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account.failed_webhooks.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountFailedWebhooksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account.failed_webhooks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountFailedWebhooksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account.failed_webhooks.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountFailedWebhooksJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAccountSupportedPlatformsJsonQueryKey() {
  return ['account.supported_platforms.json', '/account.supported_platforms.json'] as const
}

export function getAccountSupportedPlatformsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['account.supported_platforms.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountSupportedPlatformsJsonQueryKey>
  >({
    queryKey: getAccountSupportedPlatformsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['account.supported_platforms.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccountSupportedPlatformsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['account.supported_platforms.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAccountSupportedPlatformsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['account.supported_platforms.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountSupportedPlatformsJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostAttributeAddJsonMutationKey() {
  return ['attribute.add.json', '/attribute.add.json', 'POST'] as const
}

export function getPostAttributeAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.add.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.add.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAttributeAssignGroupJsonMutationKey() {
  return ['attribute.assign.group.json', '/attribute.assign.group.json', 'POST'] as const
}

export function getPostAttributeAssignGroupJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.assign.group.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.assign.group.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeAssignGroupJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.assign.group.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeAssignGroupJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.assign.group.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.assign.group.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.assign.group.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeAssignGroupJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAttributeAssignSetJsonMutationKey() {
  return ['attribute.assign.set.json', '/attribute.assign.set.json', 'POST'] as const
}

export function getPostAttributeAssignSetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.assign.set.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.assign.set.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeAssignSetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.assign.set.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeAssignSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.assign.set.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.assign.set.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.assign.set.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeAssignSetJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAttributeAttributesetListJsonQueryKey(
  options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.attributeset.list.json', '/attribute.attributeset.list.json', keyArgs] as const
}

export function getAttributeAttributesetListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeAttributesetListJsonQueryKey>
  >({
    queryKey: getAttributeAttributesetListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.attributeset.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeAttributesetListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.attributeset.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeAttributesetListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute.attributeset.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAttributeAttributesetListJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getAttributeCountJsonQueryKey(
  options?: Parameters<(typeof client)['attribute.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.count.json', '/attribute.count.json', keyArgs] as const
}

export function getAttributeCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['attribute.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeCountJsonQueryKey>
  >({
    queryKey: getAttributeCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAttributeCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteAttributeDeleteJsonMutationKey() {
  return ['attribute.delete.json', '/attribute.delete.json', 'DELETE'] as const
}

export function getDeleteAttributeDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['attribute.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttributeDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAttributeDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['attribute.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAttributeDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAttributeGroupListJsonQueryKey(
  options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.group.list.json', '/attribute.group.list.json', keyArgs] as const
}

export function getAttributeGroupListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeGroupListJsonQueryKey>
  >({
    queryKey: getAttributeGroupListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.group.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeGroupListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.group.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeGroupListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute.group.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAttributeGroupListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAttributeInfoJsonQueryKey(
  options: Parameters<(typeof client)['attribute.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.info.json', '/attribute.info.json', keyArgs] as const
}

export function getAttributeInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['attribute.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeInfoJsonQueryKey>
  >({
    queryKey: getAttributeInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['attribute.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAttributeInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAttributeListJsonQueryKey(
  options?: Parameters<(typeof client)['attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attribute.list.json', '/attribute.list.json', keyArgs] as const
}

export function getAttributeListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['attribute.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeListJsonQueryKey>
  >({
    queryKey: getAttributeListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAttributeListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAttributeTypeListJsonQueryKey() {
  return ['attribute.type.list.json', '/attribute.type.list.json'] as const
}

export function getAttributeTypeListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['attribute.type.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttributeTypeListJsonQueryKey>
  >({
    queryKey: getAttributeTypeListJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['attribute.type.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttributeTypeListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.type.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAttributeTypeListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['attribute.type.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAttributeTypeListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAttributeUnassignGroupJsonMutationKey() {
  return ['attribute.unassign.group.json', '/attribute.unassign.group.json', 'POST'] as const
}

export function getPostAttributeUnassignGroupJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeUnassignGroupJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.unassign.group.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeUnassignGroupJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.unassign.group.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.unassign.group.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeUnassignGroupJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAttributeUnassignSetJsonMutationKey() {
  return ['attribute.unassign.set.json', '/attribute.unassign.set.json', 'POST'] as const
}

export function getPostAttributeUnassignSetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeUnassignSetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.unassign.set.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeUnassignSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.unassign.set.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.unassign.set.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeUnassignSetJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAttributeUpdateJsonMutationKey() {
  return ['attribute.update.json', '/attribute.update.json', 'POST'] as const
}

export function getPostAttributeUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['attribute.update.json']['post']>[0]
      options: Parameters<(typeof client)['attribute.update.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttributeUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['attribute.update.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttributeUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['attribute.update.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['attribute.update.json']['post']>[0]
          options: Parameters<(typeof client)['attribute.update.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttributeUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBasketInfoJsonQueryKey(
  options: Parameters<(typeof client)['basket.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['basket.info.json', '/basket.info.json', keyArgs] as const
}

export function getBasketInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['basket.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBasketInfoJsonQueryKey>
  >({
    queryKey: getBasketInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['basket.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBasketInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['basket.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasketInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['basket.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBasketInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostBasketItemAddJsonMutationKey() {
  return ['basket.item.add.json', '/basket.item.add.json', 'POST'] as const
}

export function getPostBasketItemAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['basket.item.add.json']['post']>[0]
      options: Parameters<(typeof client)['basket.item.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBasketItemAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['basket.item.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBasketItemAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['basket.item.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['basket.item.add.json']['post']>[0]
          options: Parameters<(typeof client)['basket.item.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBasketItemAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostBasketLiveShippingServiceCreateJsonMutationKey() {
  return [
    'basket.live_shipping_service.create.json',
    '/basket.live_shipping_service.create.json',
    'POST',
  ] as const
}

export function getPostBasketLiveShippingServiceCreateJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[0]
      options: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBasketLiveShippingServiceCreateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['basket.live_shipping_service.create.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostBasketLiveShippingServiceCreateJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['basket.live_shipping_service.create.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['basket.live_shipping_service.create.json']['post']>[0]
          options: Parameters<
            (typeof client)['basket.live_shipping_service.create.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBasketLiveShippingServiceCreateJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteBasketLiveShippingServiceDeleteJsonMutationKey() {
  return [
    'basket.live_shipping_service.delete.json',
    '/basket.live_shipping_service.delete.json',
    'DELETE',
  ] as const
}

export function getDeleteBasketLiveShippingServiceDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['basket.live_shipping_service.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['basket.live_shipping_service.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBasketLiveShippingServiceDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['basket.live_shipping_service.delete.json'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBasketLiveShippingServiceDeleteJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['basket.live_shipping_service.delete.json']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['basket.live_shipping_service.delete.json']['delete']
          >[0]
          options: Parameters<
            (typeof client)['basket.live_shipping_service.delete.json']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBasketLiveShippingServiceDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBasketLiveShippingServiceListJsonQueryKey(
  options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'basket.live_shipping_service.list.json',
    '/basket.live_shipping_service.list.json',
    keyArgs,
  ] as const
}

export function getBasketLiveShippingServiceListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBasketLiveShippingServiceListJsonQueryKey>
  >({
    queryKey: getBasketLiveShippingServiceListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['basket.live_shipping_service.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBasketLiveShippingServiceListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['basket.live_shipping_service.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBasketLiveShippingServiceListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['basket.live_shipping_service.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBasketLiveShippingServiceListJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostBridgeDeleteJsonMutationKey() {
  return ['bridge.delete.json', '/bridge.delete.json', 'POST'] as const
}

export function getPostBridgeDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['bridge.delete.json']['post']>[0]
      options?: Parameters<(typeof client)['bridge.delete.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBridgeDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bridge.delete.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBridgeDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bridge.delete.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['bridge.delete.json']['post']>[0]
          options?: Parameters<(typeof client)['bridge.delete.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBridgeDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBridgeDownloadFileQueryKey(
  options?: Parameters<(typeof client)['bridge.download.file']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bridge.download.file', '/bridge.download.file', keyArgs] as const
}

export function getBridgeDownloadFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['bridge.download.file']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBridgeDownloadFileQueryKey>
  >({
    queryKey: getBridgeDownloadFileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bridge.download.file'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBridgeDownloadFile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bridge.download.file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBridgeDownloadFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['bridge.download.file']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBridgeDownloadFileQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostBridgeUpdateJsonMutationKey() {
  return ['bridge.update.json', '/bridge.update.json', 'POST'] as const
}

export function getPostBridgeUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['bridge.update.json']['post']>[0]
      options?: Parameters<(typeof client)['bridge.update.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBridgeUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bridge.update.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBridgeUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['bridge.update.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['bridge.update.json']['post']>[0]
          options?: Parameters<(typeof client)['bridge.update.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBridgeUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartBridgeJsonQueryKey() {
  return ['cart.bridge.json', '/cart.bridge.json'] as const
}

export function getCartBridgeJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cart.bridge.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartBridgeJsonQueryKey>
  >({
    queryKey: getCartBridgeJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.bridge.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartBridgeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.bridge.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartBridgeJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.bridge.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartBridgeJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartCatalogPriceRulesCountJsonQueryKey() {
  return ['cart.catalog_price_rules.count.json', '/cart.catalog_price_rules.count.json'] as const
}

export function getCartCatalogPriceRulesCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.catalog_price_rules.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartCatalogPriceRulesCountJsonQueryKey>
  >({
    queryKey: getCartCatalogPriceRulesCountJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.catalog_price_rules.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartCatalogPriceRulesCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartCatalogPriceRulesCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.catalog_price_rules.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCartCatalogPriceRulesCountJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getCartCatalogPriceRulesListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cart.catalog_price_rules.list.json',
    '/cart.catalog_price_rules.list.json',
    keyArgs,
  ] as const
}

export function getCartCatalogPriceRulesListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartCatalogPriceRulesListJsonQueryKey>
  >({
    queryKey: getCartCatalogPriceRulesListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.catalog_price_rules.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartCatalogPriceRulesListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.catalog_price_rules.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartCatalogPriceRulesListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.catalog_price_rules.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCartCatalogPriceRulesListJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostCartClearCacheJsonMutationKey() {
  return ['cart.clear_cache.json', '/cart.clear_cache.json', 'POST'] as const
}

export function getPostCartClearCacheJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.clear_cache.json']['post']>[0]
      options: Parameters<(typeof client)['cart.clear_cache.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartClearCacheJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.clear_cache.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartClearCacheJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.clear_cache.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.clear_cache.json']['post']>[0]
          options: Parameters<(typeof client)['cart.clear_cache.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartClearCacheJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartConfigJsonQueryKey(
  options?: Parameters<(typeof client)['cart.config.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.config.json', '/cart.config.json', keyArgs] as const
}

export function getCartConfigJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cart.config.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartConfigJsonQueryKey>
  >({
    queryKey: getCartConfigJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.config.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartConfigJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.config.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartConfigJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.config.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartConfigJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutCartConfigUpdateJsonMutationKey() {
  return ['cart.config.update.json', '/cart.config.update.json', 'PUT'] as const
}

export function getPutCartConfigUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['cart.config.update.json']['put']>[0]
      options?: Parameters<(typeof client)['cart.config.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCartConfigUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.config.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCartConfigUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.config.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['cart.config.update.json']['put']>[0]
          options?: Parameters<(typeof client)['cart.config.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCartConfigUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCartCouponAddJsonMutationKey() {
  return ['cart.coupon.add.json', '/cart.coupon.add.json', 'POST'] as const
}

export function getPostCartCouponAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['cart.coupon.add.json']['post']>[0]
      options?: Parameters<(typeof client)['cart.coupon.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartCouponAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.coupon.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartCouponAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.coupon.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['cart.coupon.add.json']['post']>[0]
          options?: Parameters<(typeof client)['cart.coupon.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartCouponAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCartCouponConditionAddJsonMutationKey() {
  return ['cart.coupon.condition.add.json', '/cart.coupon.condition.add.json', 'POST'] as const
}

export function getPostCartCouponConditionAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[0]
      options: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartCouponConditionAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.coupon.condition.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartCouponConditionAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.coupon.condition.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[0]
          options: Parameters<(typeof client)['cart.coupon.condition.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartCouponConditionAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartCouponCountJsonQueryKey(
  options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.coupon.count.json', '/cart.coupon.count.json', keyArgs] as const
}

export function getCartCouponCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartCouponCountJsonQueryKey>
  >({
    queryKey: getCartCouponCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.coupon.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartCouponCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.coupon.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartCouponCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.coupon.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartCouponCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteCartCouponDeleteJsonMutationKey() {
  return ['cart.coupon.delete.json', '/cart.coupon.delete.json', 'DELETE'] as const
}

export function getDeleteCartCouponDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCartCouponDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.coupon.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCartCouponDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.coupon.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['cart.coupon.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCartCouponDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartCouponListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.coupon.list.json', '/cart.coupon.list.json', keyArgs] as const
}

export function getCartCouponListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartCouponListJsonQueryKey>
  >({
    queryKey: getCartCouponListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.coupon.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartCouponListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.coupon.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartCouponListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.coupon.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartCouponListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCartCreateJsonMutationKey() {
  return ['cart.create.json', '/cart.create.json', 'POST'] as const
}

export function getPostCartCreateJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.create.json']['post']>[0]
      options: Parameters<(typeof client)['cart.create.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartCreateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.create.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartCreateJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.create.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.create.json']['post']>[0]
          options: Parameters<(typeof client)['cart.create.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartCreateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCartDeleteJsonMutationKey() {
  return ['cart.delete.json', '/cart.delete.json', 'DELETE'] as const
}

export function getDeleteCartDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.delete.json']['delete']>[0]
      options?: Parameters<(typeof client)['cart.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCartDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCartDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.delete.json']['delete']>[0]
          options?: Parameters<(typeof client)['cart.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCartDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartDisconnectJsonQueryKey(
  options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.disconnect.json', '/cart.disconnect.json', keyArgs] as const
}

export function getCartDisconnectJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartDisconnectJsonQueryKey>
  >({
    queryKey: getCartDisconnectJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.disconnect.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartDisconnectJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.disconnect.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartDisconnectJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.disconnect.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartDisconnectJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCartGiftcardAddJsonMutationKey() {
  return ['cart.giftcard.add.json', '/cart.giftcard.add.json', 'POST'] as const
}

export function getPostCartGiftcardAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[0]
      options: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartGiftcardAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.giftcard.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartGiftcardAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.giftcard.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[0]
          options: Parameters<(typeof client)['cart.giftcard.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartGiftcardAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartGiftcardCountJsonQueryKey(
  options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.giftcard.count.json', '/cart.giftcard.count.json', keyArgs] as const
}

export function getCartGiftcardCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartGiftcardCountJsonQueryKey>
  >({
    queryKey: getCartGiftcardCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.giftcard.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartGiftcardCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.giftcard.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartGiftcardCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.giftcard.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartGiftcardCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartGiftcardListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.giftcard.list.json', '/cart.giftcard.list.json', keyArgs] as const
}

export function getCartGiftcardListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartGiftcardListJsonQueryKey>
  >({
    queryKey: getCartGiftcardListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.giftcard.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartGiftcardListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.giftcard.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartGiftcardListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.giftcard.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartGiftcardListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartInfoJsonQueryKey(
  options?: Parameters<(typeof client)['cart.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.info.json', '/cart.info.json', keyArgs] as const
}

export function getCartInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cart.info.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCartInfoJsonQueryKey>
  >({
    queryKey: getCartInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.info.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartListJsonQueryKey() {
  return ['cart.list.json', '/cart.list.json'] as const
}

export function getCartListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cart.list.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCartListJsonQueryKey>
  >({
    queryKey: getCartListJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartMetaDataListJsonQueryKey(
  options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.meta_data.list.json', '/cart.meta_data.list.json', keyArgs] as const
}

export function getCartMetaDataListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartMetaDataListJsonQueryKey>
  >({
    queryKey: getCartMetaDataListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.meta_data.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartMetaDataListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.meta_data.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartMetaDataListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['cart.meta_data.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCartMetaDataListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCartMetaDataSetJsonMutationKey() {
  return ['cart.meta_data.set.json', '/cart.meta_data.set.json', 'POST'] as const
}

export function getPostCartMetaDataSetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[0]
      options: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartMetaDataSetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.meta_data.set.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartMetaDataSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.meta_data.set.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[0]
          options: Parameters<(typeof client)['cart.meta_data.set.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartMetaDataSetJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCartMetaDataUnsetJsonMutationKey() {
  return ['cart.meta_data.unset.json', '/cart.meta_data.unset.json', 'DELETE'] as const
}

export function getDeleteCartMetaDataUnsetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCartMetaDataUnsetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.meta_data.unset.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCartMetaDataUnsetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.meta_data.unset.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[0]
          options: Parameters<(typeof client)['cart.meta_data.unset.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCartMetaDataUnsetJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartMethodsJsonQueryKey() {
  return ['cart.methods.json', '/cart.methods.json'] as const
}

export function getCartMethodsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['cart.methods.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartMethodsJsonQueryKey>
  >({
    queryKey: getCartMethodsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.methods.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartMethodsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.methods.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartMethodsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.methods.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartMethodsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartPluginListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.plugin.list.json', '/cart.plugin.list.json', keyArgs] as const
}

export function getCartPluginListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartPluginListJsonQueryKey>
  >({
    queryKey: getCartPluginListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.plugin.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartPluginListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.plugin.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartPluginListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.plugin.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartPluginListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCartScriptAddJsonMutationKey() {
  return ['cart.script.add.json', '/cart.script.add.json', 'POST'] as const
}

export function getPostCartScriptAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.script.add.json']['post']>[0]
      options?: Parameters<(typeof client)['cart.script.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCartScriptAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.script.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCartScriptAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.script.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.script.add.json']['post']>[0]
          options?: Parameters<(typeof client)['cart.script.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCartScriptAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCartScriptDeleteJsonMutationKey() {
  return ['cart.script.delete.json', '/cart.script.delete.json', 'DELETE'] as const
}

export function getDeleteCartScriptDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['cart.script.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['cart.script.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCartScriptDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['cart.script.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCartScriptDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.script.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['cart.script.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['cart.script.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCartScriptDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCartScriptListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.script.list.json', '/cart.script.list.json', keyArgs] as const
}

export function getCartScriptListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartScriptListJsonQueryKey>
  >({
    queryKey: getCartScriptListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.script.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartScriptListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.script.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartScriptListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.script.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartScriptListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartShippingZonesListJsonQueryKey(
  options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.shipping_zones.list.json', '/cart.shipping_zones.list.json', keyArgs] as const
}

export function getCartShippingZonesListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartShippingZonesListJsonQueryKey>
  >({
    queryKey: getCartShippingZonesListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.shipping_zones.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartShippingZonesListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.shipping_zones.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartShippingZonesListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.shipping_zones.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartShippingZonesListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCartValidateJsonQueryKey(
  options?: Parameters<(typeof client)['cart.validate.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cart.validate.json', '/cart.validate.json', keyArgs] as const
}

export function getCartValidateJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cart.validate.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCartValidateJsonQueryKey>
  >({
    queryKey: getCartValidateJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cart.validate.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCartValidateJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cart.validate.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCartValidateJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cart.validate.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCartValidateJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCategoryAddJsonMutationKey() {
  return ['category.add.json', '/category.add.json', 'POST'] as const
}

export function getPostCategoryAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.add.json']['post']>[0]
      options: Parameters<(typeof client)['category.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoryAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCategoryAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.add.json']['post']>[0]
          options: Parameters<(typeof client)['category.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCategoryAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCategoryAssignJsonMutationKey() {
  return ['category.assign.json', '/category.assign.json', 'POST'] as const
}

export function getPostCategoryAssignJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.assign.json']['post']>[0]
      options: Parameters<(typeof client)['category.assign.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoryAssignJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.assign.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCategoryAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.assign.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.assign.json']['post']>[0]
          options: Parameters<(typeof client)['category.assign.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCategoryAssignJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCategoryCountJsonQueryKey(
  options?: Parameters<(typeof client)['category.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.count.json', '/category.count.json', keyArgs] as const
}

export function getCategoryCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['category.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoryCountJsonQueryKey>
  >({
    queryKey: getCategoryCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['category.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCategoryCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoryCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['category.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoryCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteCategoryDeleteJsonMutationKey() {
  return ['category.delete.json', '/category.delete.json', 'DELETE'] as const
}

export function getDeleteCategoryDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['category.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCategoryDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCategoryDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['category.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCategoryDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCategoryFindJsonQueryKey(
  options: Parameters<(typeof client)['category.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.find.json', '/category.find.json', keyArgs] as const
}

export function getCategoryFindJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['category.find.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoryFindJsonQueryKey>
  >({
    queryKey: getCategoryFindJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['category.find.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCategoryFindJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.find.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.find.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoryFindJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['category.find.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCategoryFindJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCategoryImageAddJsonMutationKey() {
  return ['category.image.add.json', '/category.image.add.json', 'POST'] as const
}

export function getPostCategoryImageAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.image.add.json']['post']>[0]
      options: Parameters<(typeof client)['category.image.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoryImageAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.image.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCategoryImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.image.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.image.add.json']['post']>[0]
          options: Parameters<(typeof client)['category.image.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCategoryImageAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCategoryImageDeleteJsonMutationKey() {
  return ['category.image.delete.json', '/category.image.delete.json', 'DELETE'] as const
}

export function getDeleteCategoryImageDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['category.image.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCategoryImageDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.image.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCategoryImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.image.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.image.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['category.image.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCategoryImageDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCategoryInfoJsonQueryKey(
  options: Parameters<(typeof client)['category.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.info.json', '/category.info.json', keyArgs] as const
}

export function getCategoryInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['category.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoryInfoJsonQueryKey>
  >({
    queryKey: getCategoryInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['category.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCategoryInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoryInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['category.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCategoryInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCategoryListJsonQueryKey(
  options?: Parameters<(typeof client)['category.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['category.list.json', '/category.list.json', keyArgs] as const
}

export function getCategoryListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['category.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoryListJsonQueryKey>
  >({
    queryKey: getCategoryListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['category.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCategoryListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoryListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['category.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCategoryListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCategoryUnassignJsonMutationKey() {
  return ['category.unassign.json', '/category.unassign.json', 'POST'] as const
}

export function getPostCategoryUnassignJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.unassign.json']['post']>[0]
      options: Parameters<(typeof client)['category.unassign.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoryUnassignJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.unassign.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCategoryUnassignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.unassign.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.unassign.json']['post']>[0]
          options: Parameters<(typeof client)['category.unassign.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCategoryUnassignJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutCategoryUpdateJsonMutationKey() {
  return ['category.update.json', '/category.update.json', 'PUT'] as const
}

export function getPutCategoryUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['category.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['category.update.json']['put']>[0]
      options: Parameters<(typeof client)['category.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCategoryUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['category.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCategoryUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['category.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['category.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['category.update.json']['put']>[0]
          options: Parameters<(typeof client)['category.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCategoryUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCustomerAddJsonMutationKey() {
  return ['customer.add.json', '/customer.add.json', 'POST'] as const
}

export function getPostCustomerAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['customer.add.json']['post']>[0]
      options?: Parameters<(typeof client)['customer.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomerAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCustomerAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['customer.add.json']['post']>[0]
          options?: Parameters<(typeof client)['customer.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomerAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCustomerAttributeListJsonQueryKey(
  options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.attribute.list.json', '/customer.attribute.list.json', keyArgs] as const
}

export function getCustomerAttributeListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerAttributeListJsonQueryKey>
  >({
    queryKey: getCustomerAttributeListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.attribute.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerAttributeListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.attribute.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerAttributeListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['customer.attribute.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomerAttributeListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCustomerCountJsonQueryKey(
  options?: Parameters<(typeof client)['customer.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.count.json', '/customer.count.json', keyArgs] as const
}

export function getCustomerCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['customer.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerCountJsonQueryKey>
  >({
    queryKey: getCustomerCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['customer.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomerCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCustomerFindJsonQueryKey(
  options: Parameters<(typeof client)['customer.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.find.json', '/customer.find.json', keyArgs] as const
}

export function getCustomerFindJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['customer.find.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerFindJsonQueryKey>
  >({
    queryKey: getCustomerFindJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.find.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerFindJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.find.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerFindJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['customer.find.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomerFindJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCustomerGroupAddJsonMutationKey() {
  return ['customer.group.add.json', '/customer.group.add.json', 'POST'] as const
}

export function getPostCustomerGroupAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['customer.group.add.json']['post']>[0]
      options: Parameters<(typeof client)['customer.group.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomerGroupAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer.group.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCustomerGroupAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.group.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['customer.group.add.json']['post']>[0]
          options: Parameters<(typeof client)['customer.group.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCustomerGroupAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCustomerGroupListJsonQueryKey(
  options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.group.list.json', '/customer.group.list.json', keyArgs] as const
}

export function getCustomerGroupListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerGroupListJsonQueryKey>
  >({
    queryKey: getCustomerGroupListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.group.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerGroupListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.group.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerGroupListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['customer.group.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomerGroupListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCustomerInfoJsonQueryKey(
  options: Parameters<(typeof client)['customer.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.info.json', '/customer.info.json', keyArgs] as const
}

export function getCustomerInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['customer.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerInfoJsonQueryKey>
  >({
    queryKey: getCustomerInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['customer.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCustomerInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCustomerListJsonQueryKey(
  options?: Parameters<(typeof client)['customer.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer.list.json', '/customer.list.json', keyArgs] as const
}

export function getCustomerListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['customer.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerListJsonQueryKey>
  >({
    queryKey: getCustomerListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['customer.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCustomerListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['customer.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCustomerListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutCustomerUpdateJsonMutationKey() {
  return ['customer.update.json', '/customer.update.json', 'PUT'] as const
}

export function getPutCustomerUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['customer.update.json']['put']>[0]
      options: Parameters<(typeof client)['customer.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCustomerUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['customer.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutCustomerUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['customer.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['customer.update.json']['put']>[0]
          options: Parameters<(typeof client)['customer.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCustomerUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrderAbandonedListJsonQueryKey(
  options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.abandoned.list.json', '/order.abandoned.list.json', keyArgs] as const
}

export function getOrderAbandonedListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderAbandonedListJsonQueryKey>
  >({
    queryKey: getOrderAbandonedListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.abandoned.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderAbandonedListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.abandoned.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderAbandonedListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.abandoned.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderAbandonedListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostOrderAddJsonMutationKey() {
  return ['order.add.json', '/order.add.json', 'POST'] as const
}

export function getPostOrderAddJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.add.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrderAddJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.add.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.add.json']['post']>[0]
          options?: Parameters<(typeof client)['order.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrderCountJsonQueryKey(
  options?: Parameters<(typeof client)['order.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.count.json', '/order.count.json', keyArgs] as const
}

export function getOrderCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.count.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['order.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderCountJsonQueryKey>
  >({
    queryKey: getOrderCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.count.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrderFinancialStatusListJsonQueryKey() {
  return ['order.financial_status.list.json', '/order.financial_status.list.json'] as const
}

export function getOrderFinancialStatusListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['order.financial_status.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderFinancialStatusListJsonQueryKey>
  >({
    queryKey: getOrderFinancialStatusListJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.financial_status.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderFinancialStatusListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.financial_status.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFinancialStatusListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.financial_status.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrderFinancialStatusListJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getOrderFindJsonQueryKey(
  options?: Parameters<(typeof client)['order.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.find.json', '/order.find.json', keyArgs] as const
}

export function getOrderFindJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.find.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['order.find.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderFindJsonQueryKey>
  >({
    queryKey: getOrderFindJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.find.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderFindJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.find.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.find.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFindJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.find.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderFindJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrderFulfillmentStatusListJsonQueryKey() {
  return ['order.fulfillment_status.list.json', '/order.fulfillment_status.list.json'] as const
}

export function getOrderFulfillmentStatusListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['order.fulfillment_status.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderFulfillmentStatusListJsonQueryKey>
  >({
    queryKey: getOrderFulfillmentStatusListJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.fulfillment_status.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderFulfillmentStatusListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.fulfillment_status.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderFulfillmentStatusListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.fulfillment_status.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOrderFulfillmentStatusListJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getOrderInfoJsonQueryKey(
  options?: Parameters<(typeof client)['order.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.info.json', '/order.info.json', keyArgs] as const
}

export function getOrderInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.info.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['order.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderInfoJsonQueryKey>
  >({
    queryKey: getOrderInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.info.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.info.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrderListJsonQueryKey(
  options?: Parameters<(typeof client)['order.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.list.json', '/order.list.json', keyArgs] as const
}

export function getOrderListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.list.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['order.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderListJsonQueryKey>
  >({
    queryKey: getOrderListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.list.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostOrderPreestimateShippingListJsonMutationKey() {
  return [
    'order.preestimate_shipping.list.json',
    '/order.preestimate_shipping.list.json',
    'POST',
  ] as const
}

export function getPostOrderPreestimateShippingListJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[0]
      options?: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderPreestimateShippingListJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.preestimate_shipping.list.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrderPreestimateShippingListJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.preestimate_shipping.list.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[0]
          options?: Parameters<(typeof client)['order.preestimate_shipping.list.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderPreestimateShippingListJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostOrderRefundAddJsonMutationKey() {
  return ['order.refund.add.json', '/order.refund.add.json', 'POST'] as const
}

export function getPostOrderRefundAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.refund.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.refund.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderRefundAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.refund.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrderRefundAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.refund.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.refund.add.json']['post']>[0]
          options?: Parameters<(typeof client)['order.refund.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderRefundAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostOrderShipmentAddJsonMutationKey() {
  return ['order.shipment.add.json', '/order.shipment.add.json', 'POST'] as const
}

export function getPostOrderShipmentAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.shipment.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.shipment.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderShipmentAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.shipment.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrderShipmentAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.shipment.add.json']['post']>[0]
          options?: Parameters<(typeof client)['order.shipment.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderShipmentAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteOrderShipmentDeleteJsonMutationKey() {
  return ['order.shipment.delete.json', '/order.shipment.delete.json', 'DELETE'] as const
}

export function getDeleteOrderShipmentDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrderShipmentDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.shipment.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteOrderShipmentDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['order.shipment.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrderShipmentDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrderShipmentInfoJsonQueryKey(
  options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.shipment.info.json', '/order.shipment.info.json', keyArgs] as const
}

export function getOrderShipmentInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderShipmentInfoJsonQueryKey>
  >({
    queryKey: getOrderShipmentInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.shipment.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderShipmentInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderShipmentInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['order.shipment.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOrderShipmentInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrderShipmentListJsonQueryKey(
  options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.shipment.list.json', '/order.shipment.list.json', keyArgs] as const
}

export function getOrderShipmentListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderShipmentListJsonQueryKey>
  >({
    queryKey: getOrderShipmentListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.shipment.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderShipmentListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderShipmentListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['order.shipment.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOrderShipmentListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostOrderShipmentTrackingAddJsonMutationKey() {
  return ['order.shipment.tracking.add.json', '/order.shipment.tracking.add.json', 'POST'] as const
}

export function getPostOrderShipmentTrackingAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[0]
      options?: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderShipmentTrackingAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.shipment.tracking.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrderShipmentTrackingAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.tracking.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[0]
          options?: Parameters<(typeof client)['order.shipment.tracking.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrderShipmentTrackingAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutOrderShipmentUpdateJsonMutationKey() {
  return ['order.shipment.update.json', '/order.shipment.update.json', 'PUT'] as const
}

export function getPutOrderShipmentUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['order.shipment.update.json']['put']>[0]
      options?: Parameters<(typeof client)['order.shipment.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrderShipmentUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.shipment.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrderShipmentUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.shipment.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['order.shipment.update.json']['put']>[0]
          options?: Parameters<(typeof client)['order.shipment.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrderShipmentUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOrderStatusListJsonQueryKey(
  options?: Parameters<(typeof client)['order.status.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.status.list.json', '/order.status.list.json', keyArgs] as const
}

export function getOrderStatusListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['order.status.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderStatusListJsonQueryKey>
  >({
    queryKey: getOrderStatusListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.status.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderStatusListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.status.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderStatusListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['order.status.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrderStatusListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getOrderTransactionListJsonQueryKey(
  options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order.transaction.list.json', '/order.transaction.list.json', keyArgs] as const
}

export function getOrderTransactionListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderTransactionListJsonQueryKey>
  >({
    queryKey: getOrderTransactionListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['order.transaction.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrderTransactionListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.transaction.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderTransactionListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['order.transaction.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOrderTransactionListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutOrderUpdateJsonMutationKey() {
  return ['order.update.json', '/order.update.json', 'PUT'] as const
}

export function getPutOrderUpdateJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.update.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['order.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['order.update.json']['put']>[0]
      options: Parameters<(typeof client)['order.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrderUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['order.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutOrderUpdateJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['order.update.json']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['order.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['order.update.json']['put']>[0]
          options: Parameters<(typeof client)['order.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrderUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductAddJsonMutationKey() {
  return ['product.add.json', '/product.add.json', 'POST'] as const
}

export function getPostProductAddJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.add.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductAddJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.add.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductAttributeListJsonQueryKey(
  options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.attribute.list.json', '/product.attribute.list.json', keyArgs] as const
}

export function getProductAttributeListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductAttributeListJsonQueryKey>
  >({
    queryKey: getProductAttributeListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.attribute.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductAttributeListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.attribute.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductAttributeListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.attribute.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductAttributeListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductAttributeValueSetJsonMutationKey() {
  return ['product.attribute.value.set.json', '/product.attribute.value.set.json', 'POST'] as const
}

export function getPostProductAttributeValueSetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[0]
      options: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductAttributeValueSetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.attribute.value.set.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductAttributeValueSetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.attribute.value.set.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[0]
          options: Parameters<(typeof client)['product.attribute.value.set.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductAttributeValueSetJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductAttributeValueUnsetJsonMutationKey() {
  return [
    'product.attribute.value.unset.json',
    '/product.attribute.value.unset.json',
    'POST',
  ] as const
}

export function getPostProductAttributeValueUnsetJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[0]
      options: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductAttributeValueUnsetJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.attribute.value.unset.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductAttributeValueUnsetJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.attribute.value.unset.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[0]
          options: Parameters<(typeof client)['product.attribute.value.unset.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductAttributeValueUnsetJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductBrandListJsonQueryKey(
  options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.brand.list.json', '/product.brand.list.json', keyArgs] as const
}

export function getProductBrandListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductBrandListJsonQueryKey>
  >({
    queryKey: getProductBrandListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.brand.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductBrandListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.brand.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductBrandListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.brand.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductBrandListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductChildItemFindJsonQueryKey(
  options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.find.json', '/product.child_item.find.json', keyArgs] as const
}

export function getProductChildItemFindJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductChildItemFindJsonQueryKey>
  >({
    queryKey: getProductChildItemFindJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.child_item.find.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductChildItemFindJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.child_item.find.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductChildItemFindJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.child_item.find.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductChildItemFindJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductChildItemInfoJsonQueryKey(
  options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.info.json', '/product.child_item.info.json', keyArgs] as const
}

export function getProductChildItemInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductChildItemInfoJsonQueryKey>
  >({
    queryKey: getProductChildItemInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.child_item.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductChildItemInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.child_item.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductChildItemInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.child_item.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductChildItemInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductChildItemListJsonQueryKey(
  options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.child_item.list.json', '/product.child_item.list.json', keyArgs] as const
}

export function getProductChildItemListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductChildItemListJsonQueryKey>
  >({
    queryKey: getProductChildItemListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.child_item.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductChildItemListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.child_item.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductChildItemListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.child_item.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductChildItemListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductCountJsonQueryKey(
  options?: Parameters<(typeof client)['product.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.count.json', '/product.count.json', keyArgs] as const
}

export function getProductCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductCountJsonQueryKey>
  >({
    queryKey: getProductCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductCurrencyAddJsonMutationKey() {
  return ['product.currency.add.json', '/product.currency.add.json', 'POST'] as const
}

export function getPostProductCurrencyAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.currency.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.currency.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductCurrencyAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.currency.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductCurrencyAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.currency.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.currency.add.json']['post']>[0]
          options: Parameters<(typeof client)['product.currency.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductCurrencyAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductCurrencyListJsonQueryKey(
  options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.currency.list.json', '/product.currency.list.json', keyArgs] as const
}

export function getProductCurrencyListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductCurrencyListJsonQueryKey>
  >({
    queryKey: getProductCurrencyListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.currency.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductCurrencyListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.currency.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductCurrencyListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.currency.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductCurrencyListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteProductDeleteJsonMutationKey() {
  return ['product.delete.json', '/product.delete.json', 'DELETE'] as const
}

export function getDeleteProductDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductFieldsJsonQueryKey() {
  return ['product.fields.json', '/product.fields.json'] as const
}

export function getProductFieldsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.fields.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductFieldsJsonQueryKey>
  >({
    queryKey: getProductFieldsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.fields.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductFieldsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.fields.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductFieldsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.fields.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductFieldsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductFindJsonQueryKey(
  options: Parameters<(typeof client)['product.find.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.find.json', '/product.find.json', keyArgs] as const
}

export function getProductFindJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.find.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['product.find.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductFindJsonQueryKey>
  >({
    queryKey: getProductFindJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.find.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductFindJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.find.json']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.find.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductFindJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.find.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductFindJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductImageAddJsonMutationKey() {
  return ['product.image.add.json', '/product.image.add.json', 'POST'] as const
}

export function getPostProductImageAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.image.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.image.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductImageAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.image.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.image.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.image.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.image.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductImageAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductImageDeleteJsonMutationKey() {
  return ['product.image.delete.json', '/product.image.delete.json', 'DELETE'] as const
}

export function getDeleteProductImageDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.image.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductImageDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.image.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.image.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.image.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.image.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductImageDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductImageUpdateJsonMutationKey() {
  return ['product.image.update.json', '/product.image.update.json', 'PUT'] as const
}

export function getPutProductImageUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.image.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.image.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductImageUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.image.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductImageUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.image.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.image.update.json']['put']>[0]
          options: Parameters<(typeof client)['product.image.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductImageUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductInfoJsonQueryKey(
  options: Parameters<(typeof client)['product.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.info.json', '/product.info.json', keyArgs] as const
}

export function getProductInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.info.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['product.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductInfoJsonQueryKey>
  >({
    queryKey: getProductInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.info.json']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductListJsonQueryKey(
  options?: Parameters<(typeof client)['product.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.list.json', '/product.list.json', keyArgs] as const
}

export function getProductListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.list.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['product.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductListJsonQueryKey>
  >({
    queryKey: getProductListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['product.list.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductManufacturerAddJsonMutationKey() {
  return ['product.manufacturer.add.json', '/product.manufacturer.add.json', 'POST'] as const
}

export function getPostProductManufacturerAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductManufacturerAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.manufacturer.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductManufacturerAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.manufacturer.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[0]
          options: Parameters<(typeof client)['product.manufacturer.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductManufacturerAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductOptionAddJsonMutationKey() {
  return ['product.option.add.json', '/product.option.add.json', 'POST'] as const
}

export function getPostProductOptionAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.option.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductOptionAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.option.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductOptionAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.option.add.json']['post']>[0]
          options: Parameters<(typeof client)['product.option.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductOptionAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductOptionAssignJsonMutationKey() {
  return ['product.option.assign.json', '/product.option.assign.json', 'POST'] as const
}

export function getPostProductOptionAssignJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.option.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.assign.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductOptionAssignJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.option.assign.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductOptionAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.assign.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.option.assign.json']['post']>[0]
          options: Parameters<(typeof client)['product.option.assign.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductOptionAssignJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductOptionListJsonQueryKey(
  options?: Parameters<(typeof client)['product.option.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.option.list.json', '/product.option.list.json', keyArgs] as const
}

export function getProductOptionListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.option.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductOptionListJsonQueryKey>
  >({
    queryKey: getProductOptionListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.option.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductOptionListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductOptionListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.option.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductOptionListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductOptionValueAddJsonMutationKey() {
  return ['product.option.value.add.json', '/product.option.value.add.json', 'POST'] as const
}

export function getPostProductOptionValueAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.option.value.add.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.value.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductOptionValueAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.option.value.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductOptionValueAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.value.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.option.value.add.json']['post']>[0]
          options: Parameters<(typeof client)['product.option.value.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductOptionValueAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductOptionValueAssignJsonMutationKey() {
  return ['product.option.value.assign.json', '/product.option.value.assign.json', 'POST'] as const
}

export function getPostProductOptionValueAssignJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.option.value.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.option.value.assign.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductOptionValueAssignJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.option.value.assign.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductOptionValueAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.value.assign.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.option.value.assign.json']['post']>[0]
          options: Parameters<(typeof client)['product.option.value.assign.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductOptionValueAssignJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductOptionValueUpdateJsonMutationKey() {
  return ['product.option.value.update.json', '/product.option.value.update.json', 'PUT'] as const
}

export function getPutProductOptionValueUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.option.value.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.option.value.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductOptionValueUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.option.value.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductOptionValueUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.option.value.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.option.value.update.json']['put']>[0]
          options: Parameters<(typeof client)['product.option.value.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductOptionValueUpdateJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductPriceAddJsonMutationKey() {
  return ['product.price.add.json', '/product.price.add.json', 'POST'] as const
}

export function getPostProductPriceAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.price.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.price.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductPriceAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.price.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductPriceAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.price.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.price.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.price.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductPriceAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductPriceDeleteJsonMutationKey() {
  return ['product.price.delete.json', '/product.price.delete.json', 'DELETE'] as const
}

export function getDeleteProductPriceDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.price.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.price.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductPriceDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.price.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductPriceDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.price.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.price.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.price.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductPriceDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductPriceUpdateJsonMutationKey() {
  return ['product.price.update.json', '/product.price.update.json', 'PUT'] as const
}

export function getPutProductPriceUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.price.update.json']['put']>[0]
      options?: Parameters<(typeof client)['product.price.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductPriceUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.price.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductPriceUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.price.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.price.update.json']['put']>[0]
          options?: Parameters<(typeof client)['product.price.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductPriceUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductReviewListJsonQueryKey(
  options: Parameters<(typeof client)['product.review.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.review.list.json', '/product.review.list.json', keyArgs] as const
}

export function getProductReviewListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.review.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductReviewListJsonQueryKey>
  >({
    queryKey: getProductReviewListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.review.list.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductReviewListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.review.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductReviewListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.review.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductReviewListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductStoreAssignJsonMutationKey() {
  return ['product.store.assign.json', '/product.store.assign.json', 'POST'] as const
}

export function getPostProductStoreAssignJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.store.assign.json']['post']>[0]
      options: Parameters<(typeof client)['product.store.assign.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductStoreAssignJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.store.assign.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductStoreAssignJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.store.assign.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.store.assign.json']['post']>[0]
          options: Parameters<(typeof client)['product.store.assign.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductStoreAssignJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductTaxAddJsonMutationKey() {
  return ['product.tax.add.json', '/product.tax.add.json', 'POST'] as const
}

export function getPostProductTaxAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.tax.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.tax.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductTaxAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.tax.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductTaxAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.tax.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.tax.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.tax.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductTaxAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductUpdateJsonMutationKey() {
  return ['product.update.json', '/product.update.json', 'PUT'] as const
}

export function getPutProductUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.update.json']['put']>[0]
          options: Parameters<(typeof client)['product.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductVariantAddJsonMutationKey() {
  return ['product.variant.add.json', '/product.variant.add.json', 'POST'] as const
}

export function getPostProductVariantAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.variant.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductVariantAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductVariantAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.variant.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.variant.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductVariantAddJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductVariantCountJsonQueryKey(
  options: Parameters<(typeof client)['product.variant.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.count.json', '/product.variant.count.json', keyArgs] as const
}

export function getProductVariantCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.variant.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductVariantCountJsonQueryKey>
  >({
    queryKey: getProductVariantCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.variant.count.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductVariantCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductVariantCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.variant.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductVariantCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteProductVariantDeleteJsonMutationKey() {
  return ['product.variant.delete.json', '/product.variant.delete.json', 'DELETE'] as const
}

export function getDeleteProductVariantDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.variant.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductVariantDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductVariantDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.variant.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.variant.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductVariantDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostProductVariantImageAddJsonMutationKey() {
  return ['product.variant.image.add.json', '/product.variant.image.add.json', 'POST'] as const
}

export function getPostProductVariantImageAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.variant.image.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.image.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductVariantImageAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.image.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductVariantImageAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.image.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.variant.image.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.variant.image.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductVariantImageAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductVariantImageDeleteJsonMutationKey() {
  return [
    'product.variant.image.delete.json',
    '/product.variant.image.delete.json',
    'DELETE',
  ] as const
}

export function getDeleteProductVariantImageDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductVariantImageDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.image.delete.json'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductVariantImageDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.image.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.variant.image.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductVariantImageDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProductVariantInfoJsonQueryKey(
  options: Parameters<(typeof client)['product.variant.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.info.json', '/product.variant.info.json', keyArgs] as const
}

export function getProductVariantInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['product.variant.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductVariantInfoJsonQueryKey>
  >({
    queryKey: getProductVariantInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.variant.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductVariantInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductVariantInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['product.variant.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getProductVariantInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProductVariantListJsonQueryKey(
  options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['product.variant.list.json', '/product.variant.list.json', keyArgs] as const
}

export function getProductVariantListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProductVariantListJsonQueryKey>
  >({
    queryKey: getProductVariantListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['product.variant.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProductVariantListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductVariantListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['product.variant.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProductVariantListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostProductVariantPriceAddJsonMutationKey() {
  return ['product.variant.price.add.json', '/product.variant.price.add.json', 'POST'] as const
}

export function getPostProductVariantPriceAddJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.variant.price.add.json']['post']>[0]
      options?: Parameters<(typeof client)['product.variant.price.add.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductVariantPriceAddJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.price.add.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProductVariantPriceAddJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.price.add.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.variant.price.add.json']['post']>[0]
          options?: Parameters<(typeof client)['product.variant.price.add.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProductVariantPriceAddJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteProductVariantPriceDeleteJsonMutationKey() {
  return [
    'product.variant.price.delete.json',
    '/product.variant.price.delete.json',
    'DELETE',
  ] as const
}

export function getDeleteProductVariantPriceDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductVariantPriceDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.price.delete.json'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProductVariantPriceDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.price.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['product.variant.price.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProductVariantPriceDeleteJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductVariantPriceUpdateJsonMutationKey() {
  return ['product.variant.price.update.json', '/product.variant.price.update.json', 'PUT'] as const
}

export function getPutProductVariantPriceUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['product.variant.price.update.json']['put']>[0]
      options?: Parameters<(typeof client)['product.variant.price.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductVariantPriceUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.price.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductVariantPriceUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.price.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['product.variant.price.update.json']['put']>[0]
          options?: Parameters<(typeof client)['product.variant.price.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductVariantPriceUpdateJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutProductVariantUpdateJsonMutationKey() {
  return ['product.variant.update.json', '/product.variant.update.json', 'PUT'] as const
}

export function getPutProductVariantUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['product.variant.update.json']['put']>[0]
      options: Parameters<(typeof client)['product.variant.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProductVariantUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['product.variant.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutProductVariantUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['product.variant.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['product.variant.update.json']['put']>[0]
          options: Parameters<(typeof client)['product.variant.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProductVariantUpdateJsonMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSubscriberListJsonQueryKey(
  options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriber.list.json', '/subscriber.list.json', keyArgs] as const
}

export function getSubscriberListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriberListJsonQueryKey>
  >({
    queryKey: getSubscriberListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['subscriber.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriberListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['subscriber.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriberListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['subscriber.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriberListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTaxClassInfoJsonQueryKey(
  options: Parameters<(typeof client)['tax.class.info.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tax.class.info.json', '/tax.class.info.json', keyArgs] as const
}

export function getTaxClassInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['tax.class.info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaxClassInfoJsonQueryKey>
  >({
    queryKey: getTaxClassInfoJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tax.class.info.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTaxClassInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tax.class.info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaxClassInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tax.class.info.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTaxClassInfoJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getWebhookCountJsonQueryKey(
  options?: Parameters<(typeof client)['webhook.count.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook.count.json', '/webhook.count.json', keyArgs] as const
}

export function getWebhookCountJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['webhook.count.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookCountJsonQueryKey>
  >({
    queryKey: getWebhookCountJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['webhook.count.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhookCountJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.count.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookCountJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['webhook.count.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhookCountJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWebhookCreateJsonMutationKey() {
  return ['webhook.create.json', '/webhook.create.json', 'POST'] as const
}

export function getPostWebhookCreateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['webhook.create.json']['post']>[0]
      options: Parameters<(typeof client)['webhook.create.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookCreateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhook.create.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhookCreateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.create.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['webhook.create.json']['post']>[0]
          options: Parameters<(typeof client)['webhook.create.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhookCreateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebhookDeleteJsonMutationKey() {
  return ['webhook.delete.json', '/webhook.delete.json', 'DELETE'] as const
}

export function getDeleteWebhookDeleteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['webhook.delete.json']['delete']>[0]
      options: Parameters<(typeof client)['webhook.delete.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookDeleteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhook.delete.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhookDeleteJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.delete.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['webhook.delete.json']['delete']>[0]
          options: Parameters<(typeof client)['webhook.delete.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhookDeleteJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhookEventsJsonQueryKey() {
  return ['webhook.events.json', '/webhook.events.json'] as const
}

export function getWebhookEventsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['webhook.events.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookEventsJsonQueryKey>
  >({
    queryKey: getWebhookEventsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['webhook.events.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhookEventsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.events.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['webhook.events.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhookEventsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getWebhookListJsonQueryKey(
  options?: Parameters<(typeof client)['webhook.list.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook.list.json', '/webhook.list.json', keyArgs] as const
}

export function getWebhookListJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['webhook.list.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookListJsonQueryKey>
  >({
    queryKey: getWebhookListJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['webhook.list.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhookListJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.list.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookListJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['webhook.list.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhookListJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutWebhookUpdateJsonMutationKey() {
  return ['webhook.update.json', '/webhook.update.json', 'PUT'] as const
}

export function getPutWebhookUpdateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['webhook.update.json']['put']>[0]
      options: Parameters<(typeof client)['webhook.update.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhookUpdateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['webhook.update.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebhookUpdateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['webhook.update.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['webhook.update.json']['put']>[0]
          options: Parameters<(typeof client)['webhook.update.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebhookUpdateJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
