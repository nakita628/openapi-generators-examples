import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIntegratorsKey() {
  return ['integrators'] as const
}

export function getPostIntegratorsTimeline202609EventsKey() {
  return ['integrators', '/integrators/timeline/2026-09/events', 'POST'] as const
}

export function usePostIntegratorsTimeline202609Events<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[0]
      options?: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegratorsTimeline202609EventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[0]
        options?: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.integrators.timeline)['2026-09']['events']['post']>[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['events']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.integrators.timeline['2026-09'].events.post(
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

export function getPostIntegratorsTimeline202609EventsBatchKey() {
  return ['integrators', '/integrators/timeline/2026-09/events/batch', 'POST'] as const
}

export function usePostIntegratorsTimeline202609EventsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
      >[0]
      options?: Parameters<
        (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegratorsTimeline202609EventsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.integrators.timeline)['2026-09']['events']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
        >[0]
        options?: Parameters<
          (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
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
              (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
            >[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['events']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.integrators.timeline['2026-09'].events.batch.post(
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

export function getPostIntegratorsTimeline202609TypesProjectsKey() {
  return ['integrators', '/integrators/timeline/2026-09/types/projects', 'POST'] as const
}

export function usePostIntegratorsTimeline202609TypesProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
      >[0]
      options?: Parameters<
        (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegratorsTimeline202609TypesProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.integrators.timeline)['2026-09']['types']['projects']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
        >[0]
        options?: Parameters<
          (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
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
              (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
            >[0]
            options?: Parameters<
              (typeof client.integrators.timeline)['2026-09']['types']['projects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.integrators.timeline['2026-09'].types.projects.post(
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
