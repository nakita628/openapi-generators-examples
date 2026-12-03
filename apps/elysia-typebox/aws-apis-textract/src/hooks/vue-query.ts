import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getXAmzTargetTextractAnalyzeDocumentKey() {
  return ['#X-Amz-Target=Textract.AnalyzeDocument'] as const
}

export function getXAmzTargetTextractAnalyzeExpenseKey() {
  return ['#X-Amz-Target=Textract.AnalyzeExpense'] as const
}

export function getXAmzTargetTextractAnalyzeIDKey() {
  return ['#X-Amz-Target=Textract.AnalyzeID'] as const
}

export function getXAmzTargetTextractDetectDocumentTextKey() {
  return ['#X-Amz-Target=Textract.DetectDocumentText'] as const
}

export function getXAmzTargetTextractGetDocumentAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetDocumentAnalysis'] as const
}

export function getXAmzTargetTextractGetDocumentTextDetectionKey() {
  return ['#X-Amz-Target=Textract.GetDocumentTextDetection'] as const
}

export function getXAmzTargetTextractGetExpenseAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetExpenseAnalysis'] as const
}

export function getXAmzTargetTextractGetLendingAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetLendingAnalysis'] as const
}

export function getXAmzTargetTextractGetLendingAnalysisSummaryKey() {
  return ['#X-Amz-Target=Textract.GetLendingAnalysisSummary'] as const
}

export function getXAmzTargetTextractStartDocumentAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartDocumentAnalysis'] as const
}

export function getXAmzTargetTextractStartDocumentTextDetectionKey() {
  return ['#X-Amz-Target=Textract.StartDocumentTextDetection'] as const
}

export function getXAmzTargetTextractStartExpenseAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartExpenseAnalysis'] as const
}

export function getXAmzTargetTextractStartLendingAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartLendingAnalysis'] as const
}

export function getPostXAmzTargetTextractAnalyzeDocumentMutationKey() {
  return [
    '#X-Amz-Target=Textract.AnalyzeDocument',
    '/#X-Amz-Target=Textract.AnalyzeDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractAnalyzeDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractAnalyzeDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeDocument'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractAnalyzeDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractAnalyzeDocumentMutationOptions<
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

export function getPostXAmzTargetTextractAnalyzeExpenseMutationKey() {
  return [
    '#X-Amz-Target=Textract.AnalyzeExpense',
    '/#X-Amz-Target=Textract.AnalyzeExpense',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractAnalyzeExpenseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractAnalyzeExpenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeExpense'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractAnalyzeExpense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[1]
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
  const mutationDefaults = getPostXAmzTargetTextractAnalyzeExpenseMutationOptions<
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

export function getPostXAmzTargetTextractAnalyzeIDMutationKey() {
  return ['#X-Amz-Target=Textract.AnalyzeID', '/#X-Amz-Target=Textract.AnalyzeID', 'POST'] as const
}

export function getPostXAmzTargetTextractAnalyzeIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractAnalyzeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeID'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractAnalyzeID<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[1]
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
  const mutationDefaults = getPostXAmzTargetTextractAnalyzeIDMutationOptions<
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

export function getPostXAmzTargetTextractDetectDocumentTextMutationKey() {
  return [
    '#X-Amz-Target=Textract.DetectDocumentText',
    '/#X-Amz-Target=Textract.DetectDocumentText',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractDetectDocumentTextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractDetectDocumentTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.DetectDocumentText'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractDetectDocumentText<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractDetectDocumentTextMutationOptions<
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

export function getPostXAmzTargetTextractGetDocumentAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.GetDocumentAnalysis',
    '/#X-Amz-Target=Textract.GetDocumentAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractGetDocumentAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractGetDocumentAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.GetDocumentAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractGetDocumentAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractGetDocumentAnalysisMutationOptions<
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

export function getPostXAmzTargetTextractGetDocumentTextDetectionMutationKey() {
  return [
    '#X-Amz-Target=Textract.GetDocumentTextDetection',
    '/#X-Amz-Target=Textract.GetDocumentTextDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractGetDocumentTextDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractGetDocumentTextDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.GetDocumentTextDetection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractGetDocumentTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractGetDocumentTextDetectionMutationOptions<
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

export function getPostXAmzTargetTextractGetExpenseAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.GetExpenseAnalysis',
    '/#X-Amz-Target=Textract.GetExpenseAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractGetExpenseAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractGetExpenseAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.GetExpenseAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractGetExpenseAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractGetExpenseAnalysisMutationOptions<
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

export function getPostXAmzTargetTextractGetLendingAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.GetLendingAnalysis',
    '/#X-Amz-Target=Textract.GetLendingAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractGetLendingAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractGetLendingAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.GetLendingAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractGetLendingAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractGetLendingAnalysisMutationOptions<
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

export function getPostXAmzTargetTextractGetLendingAnalysisSummaryMutationKey() {
  return [
    '#X-Amz-Target=Textract.GetLendingAnalysisSummary',
    '/#X-Amz-Target=Textract.GetLendingAnalysisSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractGetLendingAnalysisSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractGetLendingAnalysisSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.GetLendingAnalysisSummary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractGetLendingAnalysisSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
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
                (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractGetLendingAnalysisSummaryMutationOptions<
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

export function getPostXAmzTargetTextractStartDocumentAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.StartDocumentAnalysis',
    '/#X-Amz-Target=Textract.StartDocumentAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractStartDocumentAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractStartDocumentAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.StartDocumentAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractStartDocumentAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractStartDocumentAnalysisMutationOptions<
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

export function getPostXAmzTargetTextractStartDocumentTextDetectionMutationKey() {
  return [
    '#X-Amz-Target=Textract.StartDocumentTextDetection',
    '/#X-Amz-Target=Textract.StartDocumentTextDetection',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractStartDocumentTextDetectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractStartDocumentTextDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Textract.StartDocumentTextDetection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractStartDocumentTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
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
                (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractStartDocumentTextDetectionMutationOptions<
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

export function getPostXAmzTargetTextractStartExpenseAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.StartExpenseAnalysis',
    '/#X-Amz-Target=Textract.StartExpenseAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractStartExpenseAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractStartExpenseAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.StartExpenseAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractStartExpenseAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractStartExpenseAnalysisMutationOptions<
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

export function getPostXAmzTargetTextractStartLendingAnalysisMutationKey() {
  return [
    '#X-Amz-Target=Textract.StartLendingAnalysis',
    '/#X-Amz-Target=Textract.StartLendingAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetTextractStartLendingAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTextractStartLendingAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Textract.StartLendingAnalysis'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetTextractStartLendingAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']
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
  const mutationDefaults = getPostXAmzTargetTextractStartLendingAnalysisMutationOptions<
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
