import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPublishKey() {
  return ['publish'] as const
}

export function getPostPublishV2AttractionsKey() {
  return ['publish', '/publish/v2/attractions', 'POST'] as const
}

export function usePostPublishV2Attractions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.attractions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.publish.v2.attractions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.publish.v2.attractions.post>[0]
      options: Parameters<typeof client.publish.v2.attractions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2AttractionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.publish.v2.attractions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.publish.v2.attractions.post>[0]
        options: Parameters<typeof client.publish.v2.attractions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.publish.v2.attractions.post>[0]
            options: Parameters<typeof client.publish.v2.attractions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.attractions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublishV2AttractionsIdKey() {
  return ['publish', '/publish/v2/attractions/{id}', 'PATCH'] as const
}

export function usePatchPublishV2AttractionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publish.v2.attractions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublishV2AttractionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2
          .attractions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2AttractionsIdVideosKey() {
  return ['publish', '/publish/v2/attractions/{id}/videos', 'POST'] as const
}

export function usePostPublishV2AttractionsIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.publish.v2.attractions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2AttractionsIdVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.publish.v2.attractions>['videos']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2
          .attractions(params)
          .videos.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2EntitlementsKey() {
  return ['publish', '/publish/v2/entitlements', 'POST'] as const
}

export function usePostPublishV2Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.publish.v2.entitlements.post>[0]
      options: Parameters<typeof client.publish.v2.entitlements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2EntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.publish.v2.entitlements.post>[0]
        options: Parameters<typeof client.publish.v2.entitlements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.publish.v2.entitlements.post>[0]
            options: Parameters<typeof client.publish.v2.entitlements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.entitlements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2EventsKey() {
  return ['publish', '/publish/v2/events', 'POST'] as const
}

export function usePostPublishV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.events.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.publish.v2.events.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.publish.v2.events.post>[0]
      options: Parameters<typeof client.publish.v2.events.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.publish.v2.events.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.publish.v2.events.post>[0]
        options: Parameters<typeof client.publish.v2.events.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.publish.v2.events.post>[0]
            options: Parameters<typeof client.publish.v2.events.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublishV2EventsIdKey() {
  return ['publish', '/publish/v2/events/{id}', 'PATCH'] as const
}

export function usePatchPublishV2EventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publish.v2.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublishV2EventsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.events(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2EventsIdVideosKey() {
  return ['publish', '/publish/v2/events/{id}/videos', 'POST'] as const
}

export function usePostPublishV2EventsIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publish.v2.events>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2EventsIdVideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2
          .events(params)
          .videos.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2ExtensionsKey() {
  return ['publish', '/publish/v2/extensions', 'POST'] as const
}

export function usePostPublishV2Extensions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.extensions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.publish.v2.extensions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.publish.v2.extensions.post>[0]
      options: Parameters<typeof client.publish.v2.extensions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2ExtensionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.publish.v2.extensions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.publish.v2.extensions.post>[0]
        options: Parameters<typeof client.publish.v2.extensions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.publish.v2.extensions.post>[0]
            options: Parameters<typeof client.publish.v2.extensions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.extensions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublishV2VenuesKey() {
  return ['publish', '/publish/v2/venues', 'POST'] as const
}

export function usePostPublishV2Venues<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.venues.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.publish.v2.venues.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.publish.v2.venues.post>[0]
      options: Parameters<typeof client.publish.v2.venues.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublishV2VenuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.publish.v2.venues.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.publish.v2.venues.post>[0]
        options: Parameters<typeof client.publish.v2.venues.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.publish.v2.venues.post>[0]
            options: Parameters<typeof client.publish.v2.venues.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.venues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublishV2VenuesIdKey() {
  return ['publish', '/publish/v2/venues/{id}', 'PATCH'] as const
}

export function usePatchPublishV2VenuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.publish.v2.venues>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublishV2VenuesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[0]
        options: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.publish.v2.venues(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
