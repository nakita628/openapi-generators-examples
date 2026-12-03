import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPortalVtexcommercestableComBrKey() {
  return ['portal.vtexcommercestable.com.br'] as const
}

export function getFulfillmentEndpointKey() {
  return ['{fulfillmentEndpoint}'] as const
}

export function getMarketplaceServicesEndpointKey() {
  return ['{marketplaceServicesEndpoint}'] as const
}

export function getPostApiCheckoutPubOrderFormsSimulationKey() {
  return ['api', '/api/checkout/pub/orderForms/simulation', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormsSimulation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
      options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormsSimulationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
        options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
            options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub.orderForms.simulation.post(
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

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdKey() {
  return [
    'portal.vtexcommercestable.com.br',
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/{id}',
    'POST',
  ] as const
}

export function usePostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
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
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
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
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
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
                (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['categories']['marketplace']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['portal.vtexcommercestable.com.br'].api[
          'mkp-category-mapper'
        ].categories
          .marketplace(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterKey() {
  return [
    'portal.vtexcommercestable.com.br',
    '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
    'POST',
  ] as const
}

export function usePostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >[0]
      options: Parameters<
        (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
        >[0]
        options: Parameters<
          (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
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
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
            >[0]
            options: Parameters<
              (typeof client)['portal.vtexcommercestable.com.br']['api']['mkp-category-mapper']['connector']['register']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['portal.vtexcommercestable.com.br'].api[
          'mkp-category-mapper'
        ].connector.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFulfillmentEndpointPvtOrderFormsSimulationKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orderForms/simulation',
    'POST',
  ] as const
}

export function usePostFulfillmentEndpointPvtOrderFormsSimulation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[0]
        options: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFulfillmentEndpointPvtOrderFormsSimulationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[0]
        options: Parameters<ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']>[1]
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
              ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client>['pvt']['orderForms']['simulation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params).pvt.orderForms.simulation.post(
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

export function getPostFulfillmentEndpointPvtOrdersKey() {
  return ['{fulfillmentEndpoint}', '/{fulfillmentEndpoint}/pvt/orders', 'POST'] as const
}

export function usePostFulfillmentEndpointPvtOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[0]
        options: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFulfillmentEndpointPvtOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['pvt']['orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[0]
        options: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[0]
            options: Parameters<ReturnType<typeof client>['pvt']['orders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).pvt.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFulfillmentEndpointPvtOrdersOrderIdCancelKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orders/{orderId}/cancel',
    'POST',
  ] as const
}

export function usePostFulfillmentEndpointPvtOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFulfillmentEndpointPvtOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillKey() {
  return [
    '{fulfillmentEndpoint}',
    '/{fulfillmentEndpoint}/pvt/orders/{sellerOrderId}/fulfill',
    'POST',
  ] as const
}

export function usePostFulfillmentEndpointPvtOrdersSellerOrderIdFulfill<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFulfillmentEndpointPvtOrdersSellerOrderIdFulfillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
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
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['fulfill']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .fulfill.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/cancel',
    'POST',
  ] as const
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice',
    'POST',
  ] as const
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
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
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .invoice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}',
    'POST',
  ] as const
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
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
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .invoice(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingKey() {
  return [
    '{marketplaceServicesEndpoint}',
    '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}/tracking',
    'POST',
  ] as const
}

export function usePostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
        >['tracking']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['pvt']['orders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
            >['tracking']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
          >['tracking']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
          >['tracking']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTrackingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
            >['tracking']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
          >['tracking']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
          >['tracking']['post']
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
                ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
              >['tracking']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client>['pvt']['orders']>['invoice']
              >['tracking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .pvt.orders(params2)
          .invoice(params3)
          .tracking.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
