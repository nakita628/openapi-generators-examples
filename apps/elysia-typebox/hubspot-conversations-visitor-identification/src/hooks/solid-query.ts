import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getVisitorIdentificationKey() {
  return ['visitor-identification'] as const
}

export function getPostVisitorIdentification202609TokensCreateMutationKey() {
  return [
    'visitor-identification',
    '/visitor-identification/2026-09/tokens/create',
    'POST',
  ] as const
}

export function getPostVisitorIdentification202609TokensCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVisitorIdentification202609TokensCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['visitor-identification']['2026-09'].tokens.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVisitorIdentification202609TokensCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client)['visitor-identification']['2026-09']['tokens']['create']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVisitorIdentification202609TokensCreateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
