import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAssessmentFrameworkShareRequestsKey() {
  return ['assessmentFrameworkShareRequests'] as const
}

export function getAssessmentFrameworkShareRequestsRequestTypeKey() {
  return ['assessmentFrameworkShareRequests#requestType'] as const
}

export function getAssessmentFrameworksKey() {
  return ['assessmentFrameworks'] as const
}

export function getAssessmentFrameworksFrameworkTypeKey() {
  return ['assessmentFrameworks#frameworkType'] as const
}

export function getAssessmentReportsKey() {
  return ['assessmentReports'] as const
}

export function getAssessmentsKey() {
  return ['assessments'] as const
}

export function getControlsKey() {
  return ['controls'] as const
}

export function getControlsControlTypeKey() {
  return ['controls#controlType'] as const
}

export function getDataSourceKeywordsSourceKey() {
  return ['dataSourceKeywords#source'] as const
}

export function getDelegationsKey() {
  return ['delegations'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/associateToAssessmentReport', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .associateToAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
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
  const mutationDefaults = getPutAssessmentsAssessmentIdAssociateToAssessmentReportMutationOptions<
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

export function getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .batchAssociateToAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdBatchAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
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
  const mutationDefaults =
    getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportMutationOptions<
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

export function getPutAssessmentsAssessmentIdDelegationsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdDelegationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdDelegationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .delegations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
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
  const mutationDefaults = getPutAssessmentsAssessmentIdDelegationsMutationOptions<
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

export function getPostAssessmentsAssessmentIdDelegationsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'POST'] as const
}

export function getPostAssessmentsAssessmentIdDelegationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsAssessmentIdDelegationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .delegations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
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
  const mutationDefaults = getPostAssessmentsAssessmentIdDelegationsMutationOptions<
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

export function getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .batchDisassociateFromAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.assessments
                >['batchDisassociateFromAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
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
  const mutationDefaults =
    getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportMutationOptions<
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

export function getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
    'POST',
  ] as const
}

export function getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .controls(toValue(params3))
        .evidence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
                >['evidence']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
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
  const mutationDefaults =
    getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssessmentsQueryKey(options?: Parameters<typeof client.assessments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments', keyArgs] as const
}

export function getAssessmentsQueryOptions(options?: Parameters<typeof client.assessments.get>[0]) {
  return {
    queryKey: getAssessmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assessments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssessments<
  TData = Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
          ReturnType<typeof getAssessmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assessments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssessmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assessments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAssessmentsMutationKey() {
  return ['assessments', '/assessments', 'POST'] as const
}

export function getPostAssessmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assessments.post>[0]
      options?: Parameters<typeof client.assessments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessments<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assessments.post>[0]
            options?: Parameters<typeof client.assessments.post>[1]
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
  const mutationDefaults = getPostAssessmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssessmentFrameworksMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks', 'POST'] as const
}

export function getPostAssessmentFrameworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assessmentFrameworks.post>[0]
      options?: Parameters<typeof client.assessmentFrameworks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentFrameworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentFrameworks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentFrameworks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assessmentFrameworks.post>[0]
            options?: Parameters<typeof client.assessmentFrameworks.post>[1]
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
  const mutationDefaults = getPostAssessmentFrameworksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssessmentsAssessmentIdReportsMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/reports', 'POST'] as const
}

export function getPostAssessmentsAssessmentIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentsAssessmentIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(toValue(params)).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentsAssessmentIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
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
  const mutationDefaults = getPostAssessmentsAssessmentIdReportsMutationOptions<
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

export function getPostControlsMutationKey() {
  return ['controls', '/controls', 'POST'] as const
}

export function getPostControlsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.controls.post>[0]
      options?: Parameters<typeof client.controls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostControlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostControls<
  TError = Exclude<Awaited<ReturnType<typeof client.controls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.controls.post>[0]
            options?: Parameters<typeof client.controls.post>[1]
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
  const mutationDefaults = getPostControlsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
) {
  return ['assessments', '/assessments/{assessmentId}', toValue(params)] as const
}

export function getAssessmentsAssessmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.assessments>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssessmentsAssessmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentsAssessmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssessmentsAssessmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssessmentsAssessmentIdMutationKey() {
  return ['assessments', '/assessments/{assessmentId}', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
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
  const mutationDefaults = getPutAssessmentsAssessmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteAssessmentsAssessmentIdMutationKey() {
  return ['assessments', '/assessments/{assessmentId}', 'DELETE'] as const
}

export function getDeleteAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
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
  const mutationDefaults = getDeleteAssessmentsAssessmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getAssessmentFrameworksFrameworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
) {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', toValue(params)] as const
}

export function getAssessmentFrameworksFrameworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
  options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssessmentFrameworksFrameworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessmentFrameworks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentFrameworksFrameworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentFrameworksFrameworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssessmentFrameworksFrameworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessmentFrameworks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssessmentFrameworksFrameworkIdMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'PUT'] as const
}

export function getPutAssessmentFrameworksFrameworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentFrameworksFrameworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentFrameworks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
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
  const mutationDefaults = getPutAssessmentFrameworksFrameworkIdMutationOptions<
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

export function getDeleteAssessmentFrameworksFrameworkIdMutationKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'DELETE'] as const
}

export function getDeleteAssessmentFrameworksFrameworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentFrameworksFrameworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessmentFrameworks(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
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
  const mutationDefaults = getDeleteAssessmentFrameworksFrameworkIdMutationOptions<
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

export function getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}',
    'DELETE',
  ] as const
}

export function getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['reports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .reports(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssessmentsAssessmentIdReportsAssessmentReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['reports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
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
  const mutationDefaults = getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getControlsControlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>,
) {
  return ['controls', '/controls/{controlId}', toValue(params)] as const
}

export function getControlsControlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>,
  options?: Parameters<ReturnType<typeof client.controls>['get']>[0],
) {
  return {
    queryKey: computed(() => getControlsControlIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .controls(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useControlsControlId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getControlsControlIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.controls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getControlsControlIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .controls(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutControlsControlIdMutationKey() {
  return ['controls', '/controls/{controlId}', 'PUT'] as const
}

export function getPutControlsControlIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.controls>['put']>[0]
      options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutControlsControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.controls>['put']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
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
  const mutationDefaults = getPutControlsControlIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteControlsControlIdMutationKey() {
  return ['controls', '/controls/{controlId}', 'DELETE'] as const
}

export function getDeleteControlsControlIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.controls(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteControlsControlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.controls>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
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
  const mutationDefaults = getDeleteControlsControlIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostAccountDeregisterAccountMutationKey() {
  return ['account', '/account/deregisterAccount', 'POST'] as const
}

export function getPostAccountDeregisterAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.account.deregisterAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDeregisterAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.deregisterAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountDeregisterAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.account.deregisterAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterAccount.post>[1]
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
  const mutationDefaults = getPostAccountDeregisterAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountDeregisterOrganizationAdminAccountMutationKey() {
  return ['account', '/account/deregisterOrganizationAdminAccount', 'POST'] as const
}

export function getPostAccountDeregisterOrganizationAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountDeregisterOrganizationAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.deregisterOrganizationAdminAccount.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountDeregisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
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
  const mutationDefaults = getPostAccountDeregisterOrganizationAdminAccountMutationOptions<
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

export function getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/disassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .disassociateFromAssessmentReport.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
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
  const mutationDefaults =
    getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportMutationOptions<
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

export function getAccountStatusQueryKey() {
  return ['account', '/account/status'] as const
}

export function getAccountStatusQueryOptions(
  options?: Parameters<typeof client.account.status.get>[0],
) {
  return {
    queryKey: getAccountStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountStatus<
  TData = Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.status.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['reports']>[0]>,
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['reports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .reports(toValue(params2))
        .url.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdReportsAssessmentReportIdUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['reports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdReportsAssessmentReportIdUrlQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .reports(toValue(params2))
          .url.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdChangelogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/changelogs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdChangelogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssessmentsAssessmentIdChangelogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .changelogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdChangelogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentsAssessmentIdChangelogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssessmentsAssessmentIdChangelogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .changelogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDelegationsQueryKey(options?: Parameters<typeof client.delegations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delegations', '/delegations', keyArgs] as const
}

export function getDelegationsQueryOptions(options?: Parameters<typeof client.delegations.get>[0]) {
  return {
    queryKey: getDelegationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.delegations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDelegations<
  TData = Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delegations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
          ReturnType<typeof getDelegationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.delegations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDelegationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.delegations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']
    >[0]
  >,
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .evidenceFolders(toValue(params3))
        .evidence(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.assessments>['controlSets']
                    >['evidenceFolders']
                  >['evidence']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.assessments>['controlSets']
                    >['evidenceFolders']
                  >['evidence']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .controlSets(toValue(params2))
          .evidenceFolders(toValue(params3))
          .evidence(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .evidenceFolders(toValue(params3))
        .evidence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['evidence']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['evidence']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .controlSets(toValue(params2))
          .evidenceFolders(toValue(params3))
          .evidence.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .evidenceFolders(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['controlSets']
                  >['evidenceFolders']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .controlSets(toValue(params2))
          .evidenceFolders(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdEvidenceFoldersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/evidenceFolders',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdEvidenceFoldersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssessmentsAssessmentIdEvidenceFoldersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .evidenceFolders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdEvidenceFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentsAssessmentIdEvidenceFoldersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdEvidenceFoldersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          .evidenceFolders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assessments(toValue(params))
        ['evidenceFolders-by-assessment-control'](toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assessments(toValue(params))
          ['evidenceFolders-by-assessment-control'](toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsQueryKey() {
  return ['insights', '/insights'] as const
}

export function getInsightsQueryOptions(options?: Parameters<typeof client.insights.get>[0]) {
  return {
    queryKey: getInsightsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsights<
  TData = Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
          ReturnType<typeof getInsightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.insights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsightsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsAssessmentsAssessmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.assessments>[0]>,
) {
  return ['insights', '/insights/assessments/{assessmentId}', toValue(params)] as const
}

export function getInsightsAssessmentsAssessmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.assessments>[0]>,
  options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsAssessmentsAssessmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights
        .assessments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsAssessmentsAssessmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.assessments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsAssessmentsAssessmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsAssessmentsAssessmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights
          .assessments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountOrganizationAdminAccountQueryKey() {
  return ['account', '/account/organizationAdminAccount'] as const
}

export function getAccountOrganizationAdminAccountQueryOptions(
  options?: Parameters<typeof client.account.organizationAdminAccount.get>[0],
) {
  return {
    queryKey: getAccountOrganizationAdminAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.organizationAdminAccount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountOrganizationAdminAccount<
  TData = Extract<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountOrganizationAdminAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.organizationAdminAccount.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountOrganizationAdminAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.organizationAdminAccount.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicesQueryKey() {
  return ['services', '/services'] as const
}

export function getServicesQueryOptions(options?: Parameters<typeof client.services.get>[0]) {
  return {
    queryKey: getServicesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
          ReturnType<typeof getServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.services.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSettingsAttributeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
) {
  return ['settings', '/settings/{attribute}', toValue(params)] as const
}

export function getSettingsAttributeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getSettingsAttributeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSettingsAttribute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSettingsAttributeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSettingsAttributeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey(
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/controls-by-assessment#controlDomainId&assessmentId',
    keyArgs,
  ] as const
}

export function getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryOptions(
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0],
) {
  return {
    queryKey: getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights[
        'controls-by-assessment#controlDomainId&assessmentId'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsControlsByAssessmentControlDomainIdAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsightsControlsByAssessmentControlDomainIdAssessmentIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights[
          'controls-by-assessment#controlDomainId&assessmentId'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentFrameworkShareRequestsRequestTypeQueryKey(
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworkShareRequests#requestType',
    '/assessmentFrameworkShareRequests#requestType',
    keyArgs,
  ] as const
}

export function getAssessmentFrameworkShareRequestsRequestTypeQueryOptions(
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0],
) {
  return {
    queryKey: getAssessmentFrameworkShareRequestsRequestTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['assessmentFrameworkShareRequests#requestType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentFrameworkShareRequestsRequestType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentFrameworkShareRequestsRequestTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssessmentFrameworkShareRequestsRequestTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['assessmentFrameworkShareRequests#requestType'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentFrameworksFrameworkTypeQueryKey(
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworks#frameworkType',
    '/assessmentFrameworks#frameworkType',
    keyArgs,
  ] as const
}

export function getAssessmentFrameworksFrameworkTypeQueryOptions(
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0],
) {
  return {
    queryKey: getAssessmentFrameworksFrameworkTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['assessmentFrameworks#frameworkType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentFrameworksFrameworkType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentFrameworksFrameworkTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssessmentFrameworksFrameworkTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['assessmentFrameworks#frameworkType'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssessmentReportsQueryKey(
  options?: Parameters<typeof client.assessmentReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessmentReports', '/assessmentReports', keyArgs] as const
}

export function getAssessmentReportsQueryOptions(
  options?: Parameters<typeof client.assessmentReports.get>[0],
) {
  return {
    queryKey: getAssessmentReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assessmentReports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssessmentReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.assessmentReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentReports.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentReports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.assessmentReports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssessmentReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assessmentReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssessmentReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assessmentReports.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsControlDomainsQueryKey(
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains', keyArgs] as const
}

export function getInsightsControlDomainsQueryOptions(
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0],
) {
  return {
    queryKey: getInsightsControlDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights['control-domains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsControlDomains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsControlDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.insights)['control-domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsightsControlDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights['control-domains'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsControlDomainsByAssessmentAssessmentIdQueryKey(
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains-by-assessment#assessmentId', keyArgs] as const
}

export function getInsightsControlDomainsByAssessmentAssessmentIdQueryOptions(
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0],
) {
  return {
    queryKey: getInsightsControlDomainsByAssessmentAssessmentIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights[
        'control-domains-by-assessment#assessmentId'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsControlDomainsByAssessmentAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsControlDomainsByAssessmentAssessmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsightsControlDomainsByAssessmentAssessmentIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights[
          'control-domains-by-assessment#assessmentId'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsControlsControlDomainIdQueryKey(
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/controls#controlDomainId', keyArgs] as const
}

export function getInsightsControlsControlDomainIdQueryOptions(
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0],
) {
  return {
    queryKey: getInsightsControlsControlDomainIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights['controls#controlDomainId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsControlsControlDomainId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsControlsControlDomainIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInsightsControlsControlDomainIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights['controls#controlDomainId'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getControlsControlTypeQueryKey(
  options: Parameters<(typeof client)['controls#controlType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['controls#controlType', '/controls#controlType', keyArgs] as const
}

export function getControlsControlTypeQueryOptions(
  options: Parameters<(typeof client)['controls#controlType']['get']>[0],
) {
  return {
    queryKey: getControlsControlTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['controls#controlType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useControlsControlType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getControlsControlTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['controls#controlType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getControlsControlTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['controls#controlType'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataSourceKeywordsSourceQueryKey(
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataSourceKeywords#source', '/dataSourceKeywords#source', keyArgs] as const
}

export function getDataSourceKeywordsSourceQueryOptions(
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0],
) {
  return {
    queryKey: getDataSourceKeywordsSourceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['dataSourceKeywords#source'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataSourceKeywordsSource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataSourceKeywordsSourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataSourceKeywordsSourceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['dataSourceKeywords#source'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationsQueryKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function getNotificationsQueryOptions(
  options?: Parameters<typeof client.notifications.get>[0],
) {
  return {
    queryKey: getNotificationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotifications<
  TData = Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
          ReturnType<typeof getNotificationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountRegisterAccountMutationKey() {
  return ['account', '/account/registerAccount', 'POST'] as const
}

export function getPostAccountRegisterAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registerAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.registerAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.registerAccount.post>[0]
      options?: Parameters<typeof client.account.registerAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegisterAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registerAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRegisterAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registerAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registerAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registerAccount.post>[0]
            options?: Parameters<typeof client.account.registerAccount.post>[1]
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
  const mutationDefaults = getPostAccountRegisterAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountRegisterOrganizationAdminAccountMutationKey() {
  return ['account', '/account/registerOrganizationAdminAccount', 'POST'] as const
}

export function getPostAccountRegisterOrganizationAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegisterOrganizationAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registerOrganizationAdminAccount.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRegisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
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
  const mutationDefaults = getPostAccountRegisterOrganizationAdminAccountMutationOptions<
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

export function getPostAssessmentFrameworksFrameworkIdShareRequestsMutationKey() {
  return [
    'assessmentFrameworks',
    '/assessmentFrameworks/{frameworkId}/shareRequests',
    'POST',
  ] as const
}

export function getPostAssessmentFrameworksFrameworkIdShareRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentFrameworksFrameworkIdShareRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessmentFrameworks(toValue(params))
        .shareRequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentFrameworksFrameworkIdShareRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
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
  const mutationDefaults = getPostAssessmentFrameworksFrameworkIdShareRequestsMutationOptions<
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

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .controls(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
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
  const mutationDefaults =
    getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
    'PUT',
  ] as const
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessments(toValue(params))
        .controlSets(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdControlSetsControlSetIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.assessments>['controlSets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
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
  const mutationDefaults =
    getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAssessmentFrameworkShareRequestsRequestIdMutationKey() {
  return [
    'assessmentFrameworkShareRequests',
    '/assessmentFrameworkShareRequests/{requestId}',
    'PUT',
  ] as const
}

export function getPutAssessmentFrameworkShareRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworkShareRequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentFrameworkShareRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .assessmentFrameworkShareRequests(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentFrameworkShareRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessmentFrameworkShareRequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworkShareRequests>['put']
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
  const mutationDefaults = getPutAssessmentFrameworkShareRequestsRequestIdMutationOptions<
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

export function getPutAssessmentsAssessmentIdStatusMutationKey() {
  return ['assessments', '/assessments/{assessmentId}/status', 'PUT'] as const
}

export function getPutAssessmentsAssessmentIdStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
      options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssessmentsAssessmentIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessments(toValue(params)).status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssessmentsAssessmentIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assessments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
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
  const mutationDefaults = getPutAssessmentsAssessmentIdStatusMutationOptions<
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

export function getPutSettingsMutationKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function getPutSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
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
  const mutationDefaults = getPutSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssessmentReportsIntegrityMutationKey() {
  return ['assessmentReports', '/assessmentReports/integrity', 'POST'] as const
}

export function getPostAssessmentReportsIntegrityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assessmentReports.integrity.post>[0]
      options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssessmentReportsIntegrityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assessmentReports.integrity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssessmentReportsIntegrity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.assessmentReports.integrity.post>[0]
            options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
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
  const mutationDefaults = getPostAssessmentReportsIntegrityMutationOptions<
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
