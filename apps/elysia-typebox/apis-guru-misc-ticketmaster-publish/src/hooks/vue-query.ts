import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getPublishKey() {
  return ['publish'] as const
}

export function getPostPublishV2AttractionsMutationKey() {
  return ['publish', '/publish/v2/attractions', 'POST'] as const
}

export function getPostPublishV2AttractionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.attractions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.publish.v2.attractions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.publish.v2.attractions.post>[0]
      options: Parameters<typeof client.publish.v2.attractions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2AttractionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.attractions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2Attractions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.attractions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.publish.v2.attractions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.publish.v2.attractions.post>[0]
            options: Parameters<typeof client.publish.v2.attractions.post>[1]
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
  const mutationDefaults = getPostPublishV2AttractionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPublishV2AttractionsIdMutationKey() {
  return ['publish', '/publish/v2/attractions/{id}', 'PATCH'] as const
}

export function getPatchPublishV2AttractionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.attractions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[0]
      options: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPublishV2AttractionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2
        .attractions(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPublishV2AttractionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.attractions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.attractions>['patch']>[1]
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
  const mutationDefaults = getPatchPublishV2AttractionsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2AttractionsIdVideosMutationKey() {
  return ['publish', '/publish/v2/attractions/{id}/videos', 'POST'] as const
}

export function getPostPublishV2AttractionsIdVideosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.attractions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[0]
      options: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2AttractionsIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2
        .attractions(toValue(params))
        .videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2AttractionsIdVideos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.attractions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.publish.v2.attractions>['videos']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.publish.v2.attractions>['videos']['post']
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
  const mutationDefaults = getPostPublishV2AttractionsIdVideosMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2EntitlementsMutationKey() {
  return ['publish', '/publish/v2/entitlements', 'POST'] as const
}

export function getPostPublishV2EntitlementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.publish.v2.entitlements.post>[0]
      options: Parameters<typeof client.publish.v2.entitlements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2EntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.entitlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2Entitlements<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.publish.v2.entitlements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.publish.v2.entitlements.post>[0]
            options: Parameters<typeof client.publish.v2.entitlements.post>[1]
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
  const mutationDefaults = getPostPublishV2EntitlementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2EventsMutationKey() {
  return ['publish', '/publish/v2/events', 'POST'] as const
}

export function getPostPublishV2EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.publish.v2.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.publish.v2.events.post>[0]
      options: Parameters<typeof client.publish.v2.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2Events<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.publish.v2.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.publish.v2.events.post>[0]
            options: Parameters<typeof client.publish.v2.events.post>[1]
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
  const mutationDefaults = getPostPublishV2EventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPublishV2EventsIdMutationKey() {
  return ['publish', '/publish/v2/events/{id}', 'PATCH'] as const
}

export function getPatchPublishV2EventsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[0]
      options: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPublishV2EventsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.events(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPublishV2EventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.events>['patch']>[1]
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
  const mutationDefaults = getPatchPublishV2EventsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2EventsIdVideosMutationKey() {
  return ['publish', '/publish/v2/events/{id}/videos', 'POST'] as const
}

export function getPostPublishV2EventsIdVideosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[0]
      options: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2EventsIdVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2
        .events(toValue(params))
        .videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2EventsIdVideos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publish.v2.events>['videos']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.events>['videos']['post']>[1]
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
  const mutationDefaults = getPostPublishV2EventsIdVideosMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2ExtensionsMutationKey() {
  return ['publish', '/publish/v2/extensions', 'POST'] as const
}

export function getPostPublishV2ExtensionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.extensions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.publish.v2.extensions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.publish.v2.extensions.post>[0]
      options: Parameters<typeof client.publish.v2.extensions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2ExtensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.extensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2Extensions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.extensions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.publish.v2.extensions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.publish.v2.extensions.post>[0]
            options: Parameters<typeof client.publish.v2.extensions.post>[1]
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
  const mutationDefaults = getPostPublishV2ExtensionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPublishV2VenuesMutationKey() {
  return ['publish', '/publish/v2/venues', 'POST'] as const
}

export function getPostPublishV2VenuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.venues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.publish.v2.venues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.publish.v2.venues.post>[0]
      options: Parameters<typeof client.publish.v2.venues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublishV2VenuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.venues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPublishV2Venues<
  TError = Exclude<Awaited<ReturnType<typeof client.publish.v2.venues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.publish.v2.venues.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.publish.v2.venues.post>[0]
            options: Parameters<typeof client.publish.v2.venues.post>[1]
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
  const mutationDefaults = getPostPublishV2VenuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPublishV2VenuesIdMutationKey() {
  return ['publish', '/publish/v2/venues/{id}', 'PATCH'] as const
}

export function getPatchPublishV2VenuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.venues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[0]
      options: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPublishV2VenuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.publish.v2.venues(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPublishV2VenuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.publish.v2.venues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.publish.v2.venues>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[0]
            options: Parameters<ReturnType<typeof client.publish.v2.venues>['patch']>[1]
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
  const mutationDefaults = getPatchPublishV2VenuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
