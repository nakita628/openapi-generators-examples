import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getIntegratorsKey() {
  return ['integrators'] as const
}

export function getPostIntegratorsTimeline202609EventsMutationKey() {
  return ['integrators', '/integrators/timeline/2026-09/events', 'POST'] as const
}

export function getPostIntegratorsTimeline202609EventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[0]
      options?: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegratorsTimeline202609EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrators.timeline['2026-09'].events.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegratorsTimeline202609Events<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['events']['post']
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
  const mutationDefaults = getPostIntegratorsTimeline202609EventsMutationOptions<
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

export function getPostIntegratorsTimeline202609EventsBatchMutationKey() {
  return ['integrators', '/integrators/timeline/2026-09/events/batch', 'POST'] as const
}

export function getPostIntegratorsTimeline202609EventsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
      >[0]
      options?: Parameters<
        (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegratorsTimeline202609EventsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrators.timeline['2026-09'].events.batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegratorsTimeline202609EventsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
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
              ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
            >[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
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
  const mutationDefaults = getPostIntegratorsTimeline202609EventsBatchMutationOptions<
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

export function getPostIntegratorsTimeline202609TypesProjectsMutationKey() {
  return ['integrators', '/integrators/timeline/2026-09/types/projects', 'POST'] as const
}

export function getPostIntegratorsTimeline202609TypesProjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
      >[0]
      options?: Parameters<
        (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegratorsTimeline202609TypesProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrators.timeline['2026-09'].types.projects.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegratorsTimeline202609TypesProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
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
              ReturnType<
                (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
            >[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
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
  const mutationDefaults = getPostIntegratorsTimeline202609TypesProjectsMutationOptions<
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
